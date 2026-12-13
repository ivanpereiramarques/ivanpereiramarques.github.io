// Only aggregate figures from public project records belong in the website data.
import {setTimeout as pause} from 'node:timers/promises';

globalThis.window = {};
await import('../projects.js');

async function request(url, optional = false) {
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const response = await fetch(url, {
        headers: {'User-Agent': 'ivanpereiramarques.github.io project statistics'},
        signal: AbortSignal.timeout(15000)
      });
      if (optional && response.status === 404) return null;
      if (!response.ok) throw new Error('HTTP ' + response.status);
      return await response.json();
    } catch (error) {
      if (attempt === 3) throw new Error(url + ' — ' + error.message, {cause: error});
      await pause(attempt * 1500);
    }
  }
}

function count(value) {
  if (!Number.isSafeInteger(value) || value < 0) throw new Error('Invalid count');
  return value;
}

async function zipDownloads(repository) {
  const path = new URL(repository).pathname;
  let total = 0;
  for (let page = 1; ; page++) {
    const releases = await request('https://api.github.com/repos' + path + '/releases?per_page=100&page=' + page);
    for (const release of releases) {
      for (const asset of release.assets) {
        if (/\.zip$/i.test(asset.name)) total += count(asset.download_count);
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
    if (!plugin && !project.status) throw new Error('Missing QGIS record for ' + project.id);
  }
  if (project.githubRelease) row.github = await zipDownloads(project.repository);
  if (Object.keys(row).length) projects[project.id] = row;
}

console.log(JSON.stringify({updated: new Date().toISOString(), projects}, null, 2));
