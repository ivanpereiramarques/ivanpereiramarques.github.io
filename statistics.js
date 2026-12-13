'use strict';

const labels = {
  en: {
    heading: 'Project statistics', brand: 'Personal projects', back: '← Back to projects',
    project: 'Project', views: 'Views', downloads: 'Downloads',
    updated: 'All versions · Updated ', loading: 'Loading statistics…',
    error: 'Statistics are temporarily unavailable. Please try again later.',
    zenodoNote: 'Unique views of each record and unique downloads of its files.',
    qgisNote: 'Plugin downloads from the official QGIS repository.',
    githubNote: 'Downloads of ZIP files attached to GitHub releases.',
    qgisLink: 'Explore QGIS metrics', missing: 'A dash means the source has no published count.'
  },
  'pt-BR': {
    heading: 'Estatísticas dos projetos', brand: 'Projetos pessoais', back: '← Voltar aos projetos',
    project: 'Projeto', views: 'Visualizações', downloads: 'Downloads',
    updated: 'Todas as versões · Atualizado em ', loading: 'Carregando estatísticas…',
    error: 'Estatísticas indisponíveis no momento. Tente novamente mais tarde.',
    zenodoNote: 'Visualizações únicas de cada registro e downloads únicos dos arquivos.',
    qgisNote: 'Downloads de plugins no repositório oficial do QGIS.',
    githubNote: 'Downloads de arquivos ZIP anexados às versões publicadas no GitHub.',
    qgisLink: 'Ver métricas do QGIS', missing: 'O traço indica que a fonte ainda não publicou uma contagem.'
  }
};

let language = 'en';
try {
  if (localStorage.getItem('geoscience-language') === 'pt-BR') language = 'pt-BR';
} catch { /* The language selector also works without browser storage. */ }

let snapshot;
const latest = 'https://raw.githubusercontent.com/ivanpereiramarques/ivanpereiramarques.github.io/codex/statistics-data/statistics.json';

async function loadSnapshot() {
  for (const url of [latest, 'statistics.json']) {
    try {
      const response = await fetch(url, {signal: AbortSignal.timeout(8000)});
      if (!response.ok) continue;
      const data = await response.json();
      if (data.projects && Number.isFinite(Date.parse(data.updated))) return data;
    } catch { /* Use the dated copy shipped with the website if the live source fails. */ }
  }
  return null;
}

function appendRow(table, project, url, counts, maximum) {
  const row = document.getElementById(table).insertRow();
  const header = document.createElement('th');
  header.scope = 'row';
  const link = document.createElement('a');
  link.href = url;
  link.textContent = project.name;
  header.append(link);
  row.append(header);
  for (const value of counts) {
    const cell = row.insertCell();
    if (!Number.isSafeInteger(value) || value < 0) {
      cell.textContent = '—';
      document.getElementById('missing').hidden = false;
      continue;
    }
    const number = value.toLocaleString(language);
    if (!maximum) {
      cell.textContent = number;
      continue;
    }
    const metric = document.createElement('div');
    metric.className = 'bar';
    const track = document.createElement('span');
    track.setAttribute('aria-hidden', 'true');
    const bar = document.createElement('i');
    bar.style.width = (100 * value / maximum) + '%';
    track.append(bar);
    const label = document.createElement('b');
    label.textContent = number;
    metric.append(track, label);
    cell.append(metric);
  }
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
  const projects = snapshot.projects;
  const maximum = Math.max(1, ...Object.values(projects).flatMap(row => [row.views || 0, row.downloads || 0]));
  document.querySelectorAll('#reports tbody').forEach(table => table.replaceChildren());
  document.getElementById('missing').hidden = true;
  for (const project of window.PROJECTS) {
    const row = projects[project.id] || {};
    if (project.doi?.startsWith('10.5281/zenodo.')) {
      appendRow('records', project, 'https://doi.org/' + project.doi, [row.views, row.downloads], maximum);
    }
    if (project.qgisUrl) appendRow('plugins', project, project.qgisUrl, [row.qgis]);
    if (project.githubRelease) appendRow('releases', project, project.repository + '/releases', [row.github]);
  }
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
