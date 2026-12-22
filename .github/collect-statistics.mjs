// Only aggregate figures from public project records belong in the website data.
import {readFile} from 'node:fs/promises';
import {setTimeout as pause} from 'node:timers/promises';
import {pathToFileURL} from 'node:url';

// Bound the time spent on retries; a long rate limit must not consume the job.
const MAX_RETRY_WAIT = 120_000;

async function request(url, deadline, optional = false) {
  const target = new URL(url);
  const github = target.origin === 'https://api.github.com';
  const headers = {'User-Agent': 'ivanpereiramarques.github.io project statistics'};
  if (github) {
    headers.Accept = 'application/vnd.github+json';
    headers['X-GitHub-Api-Version'] = '2022-11-28';
    const token = process.env.STATISTICS_GITHUB_TOKEN;
    if (token) headers.Authorization = 'Bearer ' + token;
  }
  let waited = 0;
  for (let attempt = 1; attempt <= 3; attempt++) {
    deadline.throwIfAborted();
    let delay = attempt * 1500;
    let failure;
    let response;
    try {
      response = await fetch(target, {
        headers,
        redirect: github ? 'error' : 'follow',
        signal: AbortSignal.any([deadline, AbortSignal.timeout(15000)])
      });
    } catch (error) {
      failure = new Error(`${target} — network or timeout error: ${error.name}`);
    }
    if (response) {
      if (optional && response.status === 404) return null;
      if (response.ok) return await response.json();
      const status = response.status;
      const remaining = response.headers.get('x-ratelimit-remaining');
      const reset = response.headers.get('x-ratelimit-reset');
      const retryAfter = response.headers.get('retry-after');
      const requestId = response.headers.get('x-github-request-id');
      // Read the error body for classification, never print it or request headers.
      const message = github ? await response.text().catch(() => '') : '';
      const primary = github && [403, 429].includes(status) && remaining === '0';
      const limited = status === 429 || (github && status === 403 &&
        (primary || retryAfter !== null || /rate limit|abuse detection/i.test(message)));
      const retryable = limited || [408, 500, 502, 503, 504].includes(status);
      failure = new Error(`${target} — HTTP ${status}; rateLimit=${primary ? 'primary' : limited ? 'possible secondary' : 'not indicated'}; remaining=${remaining ?? '-'}; reset=${reset ?? '-'}; retry-after=${retryAfter ?? '-'}; request-id=${requestId ?? '-'}`);
      failure.rateLimited = limited;
      if (!retryable) throw failure;
      if (limited) delay = 60_000 * 2 ** (attempt - 1);
      if (retryAfter !== null) {
        const ms = /^\d+$/.test(retryAfter) ? Number(retryAfter) * 1000 : Date.parse(retryAfter) - Date.now();
        if (Number.isFinite(ms) && ms >= 0) delay = Math.max(limited ? 1000 : delay, ms + 1000);
      }
      if (primary) {
        if (reset === null || !/^\d+$/.test(reset) || !Number.isFinite(Number(reset))) throw failure;
        delay = Math.max(delay, Number(reset) * 1000 - Date.now() + 1000);
      }
      // Do not retry a known secondary limit faster on successive attempts.
      if (github && limited && !primary && attempt > 1) delay = Math.max(delay, 60_000 * 2 ** (attempt - 1));
    }
    if (attempt === 3 || waited + delay > MAX_RETRY_WAIT) throw failure;
    console.warn(`${failure.message}; retrying in ${Math.ceil(delay / 1000)}s`);
    await pause(delay, undefined, {signal: deadline});
    waited += delay;
  }
}

function isCount(value) {
  return Number.isSafeInteger(value) && value >= 0;
}

function count(value) {
  if (!isCount(value)) throw new Error('Invalid count');
  return value;
}

async function zipDownloads({repository, installerName}, deadline) {
  const path = new URL(repository).pathname;
  let total = 0;
  for (let page = 1; ; page++) {
    const releases = await request('https://api.github.com/repos' + path + '/releases?per_page=100&page=' + page, deadline);
    if (!Array.isArray(releases)) throw new Error('Invalid releases response');
    for (const release of releases) {
      if (release.draft === true) continue;
      if (!Array.isArray(release.assets)) throw new Error('Invalid release assets');
      const installer = installerName && installerName + '-' + release.tag_name.replace(/^v/i, '') + '.zip';
      for (const asset of release.assets) {
        if (typeof asset.name !== 'string') throw new Error('Invalid asset name');
        if (installer && asset.name !== installer) continue;
        if (/\.zip$/i.test(asset.name)) total = count(total + count(asset.download_count));
      }
    }
    if (releases.length < 100) return total;
  }
}

export async function collect(catalog, previous) {
  if (!previous?.projects || !Number.isFinite(Date.parse(previous.updated))) {
    throw new Error('Invalid previous statistics');
  }
  // Leave time for the final push within the ten-minute job, even during an outage.
  const deadline = AbortSignal.timeout(8 * 60_000);
  const jobs = {Zenodo: [], QGIS: [], GitHub: []};
  const fields = {Zenodo: ['views', 'downloads'], QGIS: ['qgis'], GitHub: ['github']};
  const projects = {};
  const stale = {};
  const sourceUpdated = {};
  let refreshed = 0;

  for (const project of catalog) {
    const {id, doi, qgisUrl, githubRelease} = project;
    const record = doi?.match(/^10\.5281\/zenodo\.(\d+)$/);
    if (!record && !qgisUrl && !githubRelease) continue;
    projects[id] = {};
    if (record) jobs.Zenodo.push([id, async () => {
      const {stats} = await request('https://zenodo.org/api/records/' + record[1], deadline);
      return {views: count(stats.unique_views), downloads: count(stats.unique_downloads)};
    }]);
    if (qgisUrl) jobs.QGIS.push([id, async () => {
      const plugin = await request(new URL('json', qgisUrl), deadline, true);
      if (plugin === null && (project.status || project.qgisWhenListed) &&
          !isCount(previous.projects[id]?.qgis)) return null;
      if (!plugin) throw new Error('Missing QGIS record');
      return {qgis: count(plugin.downloads)};
    }]);
    if (githubRelease) jobs.GitHub.push([id, async () => ({
      github: await zipDownloads(project, deadline)
    })]);
  }

  // Run platforms independently, but never send concurrent requests to the same host.
  await Promise.all(Object.entries(jobs).map(async ([source, tasks]) => {
    let limited = false;
    let lastSuccess = null;
    let lastReused = null;
    for (const [id, read] of tasks) {
      try {
        if (limited) throw new Error('Platform rate limit still active');
        const values = await read();
        if (values === null) {
          projects[id].qgis = null; // Plugin awaiting its first listing.
          continue;
        }
        Object.assign(projects[id], values);
        lastSuccess = new Date().toISOString();
        refreshed++;
      } catch (error) {
        if (error.rateLimited) limited = true;
        const old = previous.projects[id];
        const keys = fields[source];
        const reuse = keys.every(key => isCount(old?.[key]));
        for (const key of keys) projects[id][key] = reuse ? old[key] : null;
        // Keep the original observation date through consecutive failures.
        const stamp = previous.stale?.[id]?.[source] ?? previous.sourceUpdated?.[source] ?? previous.updated;
        (stale[id] ??= {})[source] = reuse ? stamp : null;
        if (reuse && (!lastReused || stamp > lastReused)) lastReused = stamp;
        const reason = error instanceof SyntaxError ? 'Invalid JSON' : error.message;
        console.warn(`::warning::${source} / ${id}: ${reuse ? 'kept previous counts' : 'no previous counts'} (${reason})`);
      }
    }
    // If every request failed, keep the latest data time, never the failed attempt's time.
    sourceUpdated[source] = lastSuccess ?? lastReused;
  }));

  if (!refreshed) throw new Error('No statistics refreshed; leaving the published snapshot untouched');
  const snapshot = {updated: new Date().toISOString(), sourceUpdated, projects};
  if (Object.keys(stale).length) snapshot.stale = stale;
  return snapshot;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  globalThis.window = {};
  await import('../projects.js');
  const previous = JSON.parse(await readFile(process.argv[2] ?? 'statistics.json', 'utf8'));
  console.log(JSON.stringify(await collect(window.PROJECTS, previous), null, 2));
}
