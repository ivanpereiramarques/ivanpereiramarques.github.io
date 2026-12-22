import assert from 'node:assert/strict';
import test from 'node:test';
import {collect} from './collect-statistics.mjs';

const plugin = {
  id: 'demo', doi: '10.5281/zenodo.1', qgisUrl: 'https://plugins.qgis.org/plugins/demo/',
  githubRelease: true, repository: 'https://github.com/example/demo', installerName: 'demo'
};
const earlier = {
  updated: '2026-01-01T10:00:00Z',
  projects: {demo: {views: 3, downloads: 0, qgis: 6, github: 4}}
};
const other = {id: 'other', doi: '10.5281/zenodo.2'};
const zenodo = () => Response.json({stats: {unique_views: 8, unique_downloads: 2}});
const release = {tag_name: 'v1', assets: [
  {name: 'demo-1.zip', download_count: 10}, {name: 'backup.zip', download_count: 20}
]};

function simulate(t, overrides = {}) {
  t.mock.method(console, 'warn', () => {});
  const handlers = {
    'zenodo.org': zenodo,
    'plugins.qgis.org': () => Response.json({downloads: 12}),
    'api.github.com': () => Response.json([release]),
    ...overrides
  };
  t.mock.method(globalThis, 'fetch', async url => handlers[url.hostname](url));
}

test('keeps both Zenodo fields together, including zero, and updates other records', async t => {
  let failed = true;
  simulate(t, {'zenodo.org': url => failed && url.pathname.endsWith('/1')
    ? Response.json({stats: {unique_views: 999, unique_downloads: -1}}) : zenodo()});
  const result = await collect([plugin, other], earlier);
  assert.deepEqual(result.projects.demo, {views: 3, downloads: 0, qgis: 12, github: 10});
  assert.deepEqual(result.projects.other, {views: 8, downloads: 2});
  assert.deepEqual(result.stale, {demo: {Zenodo: earlier.updated}});
  assert.ok(Date.parse(result.sourceUpdated.Zenodo) > Date.parse(earlier.updated));
  const again = await collect([plugin, other], result);
  assert.deepEqual(again.stale, result.stale);
  failed = false;
  const recovered = await collect([plugin, other], again);
  assert.equal(recovered.stale, undefined);
  assert.equal(recovered.projects.demo.downloads, 2);
});

test('a missing QGIS record keeps its count, or stays unavailable before first listing', async t => {
  simulate(t, {'plugins.qgis.org': () => new Response(null, {status: 404})});
  const unlisted = {...plugin, id: 'pending', qgisWhenListed: true};
  const first = {...plugin, id: 'new'};
  const result = await collect([plugin, unlisted, first], earlier);
  assert.deepEqual(result.projects.demo, {views: 8, downloads: 2, qgis: 6, github: 10});
  assert.equal(result.projects.pending.qgis, null);
  assert.equal(result.projects.new.qgis, null);
  assert.deepEqual(result.stale, {demo: {QGIS: earlier.updated}, new: {QGIS: null}});
  assert.equal(result.sourceUpdated.QGIS, earlier.updated);
});

test('keeps the platform clock across outages and resets it on recovery', async t => {
  const lastQgis = '2026-01-01T09:55:00.000Z';
  const seed = {...earlier, sourceUpdated: {QGIS: lastQgis}};
  let failed = true;
  simulate(t, {'plugins.qgis.org': () => failed
    ? new Response(null, {status: 404}) : Response.json({downloads: 15})});
  const first = await collect([plugin], seed);
  const next = await collect([plugin], first);
  assert.equal(next.sourceUpdated.QGIS, lastQgis);
  assert.equal(next.stale.demo.QGIS, lastQgis);
  assert.ok(Date.parse(next.sourceUpdated.GitHub) > Date.parse(lastQgis));
  failed = false;
  const fresh = await collect([plugin], next);
  assert.equal(fresh.stale, undefined);
  assert.ok(Date.parse(fresh.sourceUpdated.QGIS) > Date.parse(lastQgis));
  assert.ok(Date.parse(fresh.sourceUpdated.QGIS) <= Date.parse(fresh.updated));
});

test('a platform with no readings and no previous numbers has no timestamp', async t => {
  simulate(t, {'plugins.qgis.org': () => new Response(null, {status: 404})});
  const result = await collect([{...plugin, id: 'new'}], earlier);
  assert.equal(result.sourceUpdated.QGIS, null);
  assert.equal(result.projects.new.qgis, null);
  assert.ok(result.sourceUpdated.Zenodo && result.sourceUpdated.GitHub);
});

test('a failed later GitHub page discards the partial sum and respects rate limits', async t => {
  let calls = 0;
  simulate(t, {'api.github.com': url => {
    calls++;
    if (url.searchParams.get('page') === '1') return Response.json(Array(100).fill(release));
    return new Response(null, {status: 429, headers: {'retry-after': '900'}});
  }});
  const result = await collect([plugin, {...plugin, id: 'new'}], earlier);
  assert.equal(calls, 2);
  assert.deepEqual(result.projects.demo, {views: 8, downloads: 2, qgis: 12, github: 4});
  assert.equal(result.projects.new.github, null);
  assert.deepEqual(result.stale, {demo: {GitHub: earlier.updated}, new: {GitHub: null}});
});

test('a timeout on Zenodo does not block other platforms or set stale counts to zero', async t => {
  let tries = 0;
  const finished = [];
  simulate(t, {
    'zenodo.org': () => {
      tries++;
      throw new DOMException('Timed out', 'TimeoutError');
    },
    'plugins.qgis.org': () => { finished.push('QGIS'); return Response.json({downloads: 0}); },
    'api.github.com': () => { finished.push('GitHub'); return Response.json([release]); }
  });
  const pending = collect([plugin], earlier);
  assert.deepEqual(finished.sort(), ['GitHub', 'QGIS']);
  const result = await pending;
  assert.equal(tries, 3);
  assert.deepEqual(result.projects.demo, {views: 3, downloads: 0, qgis: 0, github: 10});
  assert.deepEqual(result.stale, {demo: {Zenodo: earlier.updated}});
});

test('total failure refuses to publish an apparently fresh snapshot', async t => {
  const fail = () => new Response(null, {status: 403});
  simulate(t, {'zenodo.org': fail, 'plugins.qgis.org': fail, 'api.github.com': fail});
  await assert.rejects(collect([plugin], earlier), /No statistics refreshed/);
  await assert.rejects(collect([plugin], {}), /Invalid previous/);
});
