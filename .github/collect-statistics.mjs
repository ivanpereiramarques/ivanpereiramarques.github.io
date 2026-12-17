// Only aggregate figures from public project records belong in the website data.
import {setTimeout as pause} from 'node:timers/promises';

globalThis.window = {};
await import('../projects.js');

// Bound the time spent on retries; a long rate limit must not consume the job.
const MAX_RETRY_WAIT = 120_000;

async function request(url, optional = false) {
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
    let delay = attempt * 1500;
    let failure;
    let response;
    try {
      response = await fetch(target, {
        headers,
        redirect: github ? 'error' : 'follow',
        signal: AbortSignal.timeout(15000)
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
    await pause(delay);
    waited += delay;
  }
}

function count(value) {
  if (!Number.isSafeInteger(value) || value < 0) throw new Error('Invalid count');
  return value;
}

async function zipDownloads({repository, installerName}) {
  const path = new URL(repository).pathname;
  let total = 0;
  for (let page = 1; ; page++) {
    const releases = await request('https://api.github.com/repos' + path + '/releases?per_page=100&page=' + page);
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

const projects = {};
for (const project of window.PROJECTS) {
  const record = project.doi?.match(/^10\.5281\/zenodo\.(\d+)$/);
  const row = {};
  if (record) {
    const {stats} = await request('https://zenodo.org/api/records/' + record[1]);
    row.views = count(stats.unique_views);
    row.downloads = count(stats.unique_downloads);
  }
  if (project.qgisUrl) {
    const plugin = await request(new URL('json', project.qgisUrl), true);
    row.qgis = plugin ? count(plugin.downloads) : null;
    if (!plugin && !project.status && !project.qgisWhenListed) throw new Error('Missing QGIS record for ' + project.id);
  }
  if (project.githubRelease) row.github = await zipDownloads(project);
  if (Object.keys(row).length) projects[project.id] = row;
}

console.log(JSON.stringify({updated: new Date().toISOString(), projects}, null, 2));
