'use strict';
const strings = {
 en:{skip:'Skip to projects',brand:'Personal projects',navProjects:'Projects',navAbout:'About',statistics:'Statistics',eyebrow:'GEOLOGY · GEOPHYSICS · GIS',heading:'Open-source tools for geosciences.',intro:'Personal software projects for geological mapping, mineral exploration and spatial analysis. Built to support practical work and reproducible research.',explore:'Explore projects ↓',illustration:'Conceptual illustration · not a geological dataset',projects:'Software & projects',aboutLabel:'ABOUT',scholar:'Google Scholar',aboutText:'Geologist (PhD) interested in mineral exploration, geological mapping and open-source tools for geosciences. This site brings together personal software projects and collaborative scientific work.',disclaimer:'This is a personal website. It is not an official institutional website, and the projects are not presented as institutional products.',footer:'Personal projects · Individual software licences apply.',qgis:'QGIS plugin','qgis-resources':'QGIS resources',gee:'Earth Engine app',other:'Other software',download:'Download',repository:'Code on GitHub',qgisRepo:'QGIS plugin page',publication:'Cite (DOI)',demo:'Video demonstration · 1 min',versionDoi:'Version DOI',otherGroup:'Other projects',emptyGroup:'No projects published in this category yet.',openApp:'Open in Code Editor',runHint:'In the editor, click Run.',geeInstructions:'In the Code Editor, sign in with your Google account and select your own registered Earth Engine project. Click Run to start the app.'},
 'pt-BR':{skip:'Ir para projetos',brand:'Projetos pessoais',navProjects:'Projetos',navAbout:'Sobre',statistics:'Estatísticas',eyebrow:'GEOLOGIA · GEOFÍSICA · SIG',heading:'Ferramentas abertas para geociências.',intro:'Projetos pessoais de software para mapeamento geológico, exploração mineral e análise espacial, voltados ao trabalho prático e à pesquisa reprodutível.',explore:'Explorar projetos ↓',illustration:'Ilustração conceitual · não representa dados geológicos',projects:'Softwares e projetos',aboutLabel:'SOBRE',scholar:'Google Acadêmico',aboutText:'Geólogo (PhD), interessado em exploração mineral, mapeamento geológico e ferramentas de código aberto para geociências. Esta página reúne projetos pessoais de software e trabalhos científicos colaborativos.',disclaimer:'Esta é uma página pessoal. Não é um site institucional oficial, e os projetos não são apresentados como produtos institucionais.',footer:'Projetos pessoais · Cada software segue sua própria licença.',qgis:'Plugin QGIS','qgis-resources':'Recursos QGIS',gee:'Aplicativo Earth Engine',other:'Outros softwares',download:'Baixar',repository:'Código no GitHub',qgisRepo:'Página no QGIS',publication:'Citar (DOI)',demo:'Vídeo demonstrativo · 1 min',versionDoi:'DOI da versão',otherGroup:'Outros projetos',emptyGroup:'Nenhum projeto publicado nesta categoria por enquanto.',openApp:'Abrir no Code Editor',runHint:'No editor, clique em Run.',geeInstructions:'No Code Editor, entre com sua conta Google e selecione seu próprio projeto registrado no Earth Engine. Clique em Run para iniciar o aplicativo.'}
};
let lang='en';
try{const saved=localStorage.getItem('geoscience-language');if(strings[saved])lang=saved;}catch(e){}
function el(tag, cls, text){const node=document.createElement(tag);if(cls)node.className=cls;if(text!==undefined)node.textContent=text;return node;}
function link(text,href,cls){const a=el('a',cls,text);a.href=href;return a;}
const latestVersions = new Map();
const versionLabels = new Map();

// Show links for newly listed plugins once the public QGIS feed returns a count, including zero.
async function readPublicCounts() {
  try {
    const url = 'https://raw.githubusercontent.com/ivanpereiramarques/ivanpereiramarques.github.io/codex/statistics-data/statistics.json?v=537460a8';
    const response = await fetch(url, {signal: AbortSignal.timeout(8000)});
    if (response.ok) return (await response.json()).projects;
  } catch {
    // The GitHub installer is available independently of the QGIS listing.
  }
}
const publicCounts = window.PROJECTS.some(p => p.qgisWhenListed) ? readPublicCounts() : null;

async function refreshVersion(project) {
  try {
    const repository = new URL(project.repository);
    const path = repository.pathname.replace(/\/$/, '');
    if (repository.origin !== 'https://github.com' || !/^\/[^/]+\/[^/]+$/.test(path)) return;
    const response = await fetch('https://api.github.com/repos' + path + '/releases/latest');
    if (!response.ok) return;
    const {tag_name: tag} = await response.json();
    if (typeof tag !== 'string' || !tag.trim()) return;
    const version = tag.trim().replace(/^v(?=\d)/i, '');
    latestVersions.set(project.id, version);
    versionLabels.get(project.id).textContent = '· v' + version;
  } catch {
    // The catalogue already displays the configured version when GitHub is unavailable.
  }
}

function render() {
  const t = strings[lang];
  document.documentElement.lang = lang;
  document.title = lang === 'en' ? 'Ivan Pereira Marques — Geoscience tools' : 'Ivan Pereira Marques — Ferramentas para geociências';
  document.querySelectorAll('[data-t]').forEach(node => {
    const value = t[node.dataset.t];
    if (value !== undefined) node.textContent = value;
  });
  document.querySelectorAll('[data-lang]').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.lang === lang));
  });

  const qgis = document.getElementById('qgis-list');
  const gee = document.getElementById('gee-list');
  const other = document.getElementById('other-list');
  for (const list of [qgis, gee, other]) list.replaceChildren();
  const groups = new Map([['qgis', qgis], ['qgis-resources', qgis], ['gee', gee]]);
  for (const project of window.PROJECTS) {
    const list = groups.get(project.category) || other;
    list.append(createProjectCard(project, t));
  }
  document.getElementById('other-empty').hidden = other.childElementCount > 0;
}

function createProjectCard(p, t) {
  const featured = p.featured && (p.video || p.image || p.icon);
  const article = el('article', featured ? 'project featured' : 'project');
  article.id = p.id;
  const body = el('div', 'project-body');
  const meta = el('div', 'project-meta');
  const versionLabel = el('span', '', '· v' + (latestVersions.get(p.id) || p.version));
  versionLabels.set(p.id, versionLabel);
  meta.append(el('span','category',t[p.category]||p.category),el('span','',String(p.year)),versionLabel);
  if(p.license)meta.append(el('span','','· '+p.license));const heading=el('h4','',p.name);
  if(p.video && p.icon){
    const icon=el('img','heading-icon');
    icon.src=p.icon;
    icon.alt='';
    heading.prepend(icon);
  }
  body.append(meta,heading,el('p','authors',p.authors),el('p','description',p.description[lang]||p.description.en));
  const topics = p.tags?.[lang] || p.tags?.en;
  if (topics?.length) body.append(el('p', 'topics', topics.join(' · ')));

  const actions = el('div', 'actions');
  if (p.earthEngineUrl) {
    const launch = link(t.openApp, p.earthEngineUrl, 'action main');
    const hint = el('small', 'project-status', t.runHint);
    hint.id = p.id + '-run-hint';
    launch.setAttribute('aria-describedby', hint.id);
    const group = el('div', 'action-with-status');
    group.append(launch, hint);
    actions.append(group);
  }
  if (p.download) actions.append(link(t.download, p.download, 'action main'));
  if (p.repository) actions.append(link(t.repository, p.repository, 'action'));
  if (p.qgisUrl) {
    const qgisLink = link(t.qgisRepo, p.qgisUrl, 'action');
    if (p.qgisWhenListed) {
      const slot = document.createComment('QGIS');
      actions.append(slot);
      publicCounts.then(projects => {
        const count = projects?.[p.id]?.qgis;
        if (Number.isSafeInteger(count) && count >= 0) slot.replaceWith(qgisLink);
      });
    } else if (p.status) {
      const group = el('div', 'action-with-status');
      const status = el('small', 'project-status', p.status[lang] || p.status.en);
      status.id = p.id + '-qgis-status';
      qgisLink.setAttribute('aria-describedby', status.id);
      group.append(qgisLink, status);
      actions.append(group);
    } else {
      actions.append(qgisLink);
    }
  }
  if (p.doi) actions.append(link(t.publication, 'https://doi.org/' + p.doi, 'action'));
  body.append(actions);
  if (p.versionDoi) {
    const doi = el('p', 'doi', t.versionDoi + ': ');
    doi.append(link(p.versionDoi, 'https://doi.org/' + p.versionDoi));
    body.append(doi);
  }
  article.append(body);
  if (p.video) {
    const caption = p.videoCaption?.[lang] || p.videoCaption?.en || t.demo;
    const media = el('div', 'media');
    const video = el('video');
    video.controls = true;
    video.preload = 'none';
    video.playsInline = true;
    video.poster = p.poster || '';
    video.setAttribute('aria-label', p.name + ' — ' + caption);
    const source = el('source');
    source.src = p.video;
    source.type = 'video/mp4';
    if (p.videoAspectRatio) video.style.aspectRatio = p.videoAspectRatio;
    video.append(source);
    for (const sub of p.subtitles || []) {
      const track = el('track');
      track.kind = 'subtitles';
      track.srclang = sub.lang;
      track.label = sub.label;
      track.default = sub.lang === lang;
      track.src = sub.src;
      video.append(track);
    }
    video.append(link(caption, p.video));
    media.append(video, el('p', '', caption));
    article.append(media);
  } else if (p.image) {
    const figure = el('figure', 'media project-image');
    const image = el('img');
    image.src = p.image;
    image.alt = p.imageAlt?.[lang] || p.imageAlt?.en || '';
    image.loading = 'lazy';
    figure.append(image);
    if (p.imageCaption) figure.append(el('figcaption', '', p.imageCaption[lang] || p.imageCaption.en));
    article.append(figure);
  } else if(p.icon){
    const media=el('div','media project-icon');
    const icon=document.createElement('img');
    icon.src=p.icon;
    icon.alt='';
    media.append(icon);
    article.append(media);
  }
  return article;
}
document.querySelectorAll('[data-lang]').forEach(n=>n.addEventListener('click',()=>{lang=n.dataset.lang;try{localStorage.setItem('geoscience-language',lang);}catch(e){}render();}));render();

for (const project of window.PROJECTS) {
  if (project.githubRelease) refreshVersion(project);
}
