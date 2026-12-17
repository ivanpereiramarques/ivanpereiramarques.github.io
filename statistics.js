'use strict';

const labels = {
  en: {
    heading: 'Project statistics', brand: 'Personal projects', back: '← Back to projects',
    project: 'Project', views: 'Views', downloads: 'Downloads',
    total: 'Total downloads', all: 'All projects',
    updated: 'All versions · Updated ', loading: 'Loading statistics…',
    error: 'Statistics are temporarily unavailable. Please try again later.',
    counts: 'Zenodo counts unique views and downloads. QGIS counts plugin downloads and GitHub counts ZIP downloads from releases.',
    totalsNote: 'Totals include all reported downloads. The same person may download from several platforms.',
    missing: 'A dash (—) means no count is available.',
    qgisLink: 'Explore QGIS metrics'
  },
  'pt-BR': {
    heading: 'Estatísticas dos projetos', brand: 'Projetos pessoais', back: '← Voltar aos projetos',
    project: 'Projeto', views: 'Visualizações', downloads: 'Downloads',
    total: 'Downloads totais', all: 'Todos os projetos',
    updated: 'Todas as versões · Atualizado em ', loading: 'Carregando estatísticas…',
    error: 'Estatísticas indisponíveis no momento. Tente novamente mais tarde.',
    counts: 'O Zenodo conta visualizações e downloads únicos. O QGIS conta downloads de plugins e o GitHub, de arquivos ZIP anexados às versões publicadas.',
    totalsNote: 'Os totais somam os downloads informados. Uma pessoa pode baixar o mesmo projeto em várias plataformas.',
    missing: 'O traço (—) indica que não há contagem disponível.',
    qgisLink: 'Ver métricas do QGIS'
  }
};

let language = 'en';
try {
  if (localStorage.getItem('geoscience-language') === 'pt-BR') language = 'pt-BR';
} catch { /* The language selector also works without browser storage. */ }

let snapshot;
const latest = 'https://raw.githubusercontent.com/ivanpereiramarques/ivanpereiramarques.github.io/codex/statistics-data/statistics.json?v=537460a8';

async function fetchSnapshot(url) {
  try {
    const response = await fetch(url, {cache: 'no-cache', signal: AbortSignal.timeout(8000)});
    if (!response.ok) return null;
    const data = await response.json();
    if (data.projects && Number.isFinite(Date.parse(data.updated))) return data;
  } catch { /* The other copy may still be available. */ }
  return null;
}

async function loadSnapshot() {
  // A cached response from GitHub may predate the copy published with the site.
  const [live, bundled] = await Promise.all([
    fetchSnapshot(latest),
    fetchSnapshot('statistics.json?v=d3f291bc')
  ]);
  if (!live || !bundled) return live || bundled;
  return Date.parse(live.updated) >= Date.parse(bundled.updated) ? live : bundled;
}

const columns = [
  {key: 'views', source: 'Zenodo', metric: 'views'},
  {key: 'downloads', source: 'Zenodo', metric: 'downloads'},
  {key: 'qgis', source: 'QGIS', metric: 'downloads'},
  {key: 'github', source: 'GitHub', metric: 'downloads'}
];

function sumCounts(values) {
  const counts = values.filter(value => value !== null);
  return counts.length ? counts.reduce((sum, value) => sum + value, 0) : null;
}

function totalDownloads(values) {
  return sumCounts(values.filter((_, i) => columns[i].metric === 'downloads'));
}

function projectStats(project) {
  const data = snapshot.projects[project.id] || {};
  const urls = {
    Zenodo: project.doi?.startsWith('10.5281/zenodo.') ? 'https://doi.org/' + project.doi : null,
    QGIS: project.qgisUrl,
    GitHub: project.githubRelease ? project.repository + '/releases' : null
  };
  if (!Object.values(urls).some(Boolean)) return null;
  const values = columns.map(({key, source}) => {
    const value = data[key];
    return urls[source] && Number.isSafeInteger(value) && value >= 0 ? value : null;
  });
  return {project, urls, values, total: totalDownloads(values)};
}

function makeLink(url, text) {
  const link = document.createElement('a');
  link.href = url;
  link.textContent = text;
  return link;
}

function appendCounts(row, {project, urls, values, total}, maximum) {
  const t = labels[language];
  values.forEach((value, i) => {
    const cell = row.insertCell();
    const {source, metric} = columns[i];
    cell.dataset.labelText = source + '\n' + t[metric];
    if (value === null) {
      cell.textContent = '—';
      cell.className = 'unavailable';
      document.getElementById('missing').hidden = false;
    } else if (project) {
      const number = value.toLocaleString(language);
      const link = makeLink(urls[source], number);
      link.setAttribute('aria-label', `${number} · ${t[metric]} · ${source} · ${project.name}`);
      cell.append(link);
    } else {
      cell.textContent = value.toLocaleString(language);
    }
  });
  const cell = row.insertCell();
  cell.className = 'total';
  cell.dataset.labelText = t.total;
  if (project && total !== null) {
    const bar = document.createElement('span');
    bar.className = 'bar';
    bar.setAttribute('aria-hidden', 'true');
    bar.style.setProperty('--share', 100 * total / maximum + '%');
    cell.append(bar);
  }
  cell.append(total === null ? '—' : total.toLocaleString(language));
}

function renderStatistics() {
  const t = labels[language];
  document.documentElement.lang = language;
  document.title = t.heading + ' — Ivan Pereira Marques';
  document.querySelectorAll('[data-label]').forEach(node => {
    node.textContent = t[node.dataset.label];
  });
  document.querySelectorAll('[data-lang]').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.lang === language));
  });
  const updated = document.getElementById('updated');
  if (!snapshot) {
    updated.textContent = snapshot === null ? t.error : t.loading;
    return;
  }
  const date = new Date(snapshot.updated);
  updated.textContent = t.updated + date.toLocaleDateString(language, {dateStyle: 'long'});
  const projects = window.PROJECTS.map(projectStats).filter(Boolean);
  const maximum = Math.max(1, ...projects.map(entry => entry.total ?? 0));
  const body = document.getElementById('records');
  body.replaceChildren();
  document.getElementById('missing').hidden = true;
  for (const entry of projects) {
    const row = body.insertRow();
    const header = document.createElement('th');
    header.scope = 'row';
    header.append(makeLink('./#' + entry.project.id, entry.project.name));
    row.append(header);
    appendCounts(row, entry, maximum);
  }
  const totals = document.getElementById('totals');
  totals.replaceChildren(totals.firstElementChild);
  const values = columns.map((_, i) => sumCounts(projects.map(entry => entry.values[i])));
  appendCounts(totals, {values, total: totalDownloads(values)});
  document.getElementById('reports').hidden = false;
}

document.querySelectorAll('[data-lang]').forEach(button => {
  button.addEventListener('click', () => {
    language = button.dataset.lang;
    try { localStorage.setItem('geoscience-language', language); } catch {}
    renderStatistics();
  });
});
renderStatistics();
loadSnapshot().then(data => {
  snapshot = data;
  renderStatistics();
});
