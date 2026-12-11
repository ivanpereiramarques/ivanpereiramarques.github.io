// Edit this file to add or update a project. No build process is needed.
window.PROJECTS = [
  {
    id: "geo-magic-wand",
    name: "Geo Magic Wand",
    category: "qgis",
    year: 2026,
    version: "0.7.2",
    githubRelease: true,
    license: "GPL-3.0-only",
    featured: true,
    authors: "Ivan Pereira Marques",
    description: {
      en: "Interactive multi-raster segmentation for semi-automated geological mapping. Delineate geological units using geophysical and topographic data, with structural barriers and topological constraints.",
      "pt-BR": "Segmentação interativa multirraster para mapeamento geológico semiautomatizado. Delimite unidades geológicas usando dados geofísicos e topográficos, com condicionantes estruturais e topológicos."
    },
    tags: {en: ["Geological mapping", "Raster segmentation", "Geophysics"], "pt-BR": ["Mapeamento geológico", "Segmentação raster", "Geofísica"]},
    repository: "https://github.com/ivanpereiramarques/geo-magic-wand",
    qgisUrl: "https://plugins.qgis.org/plugins/geo_magic_wand/",
    download: "https://github.com/ivanpereiramarques/geo-magic-wand/releases/latest",
    doi: "10.5281/zenodo.24991643",
    video: "assets/geo-magic-wand.mp4",
    poster: "assets/geo-magic-wand.jpg"
  },
  {
    id: "irregular-grid-planner",
    name: "Irregular Grid Planner",
    category: "qgis",
    year: 2026,
    version: "0.2.2",
    githubRelease: true,
    license: "GPL-3.0-only",
    featured: true,
    authors: "Ivan Pereira Marques",
    description: {
      en: "Plan stations along roads and tracks for ground gravity surveys, regional soil geochemistry, mineral exploration and environmental monitoring. Compare five sampling methods that account for existing stations, survey boundaries and minimum spacing. Use coverage curves to see whether fewer stations can still meet your spatial coverage target.",
      "pt-BR": "Planeje estações ao longo de estradas e trilhas para levantamentos gravimétricos terrestres, geoquímica regional de solos, exploração mineral e monitoramento ambiental. Compare cinco métodos de amostragem considerando as estações existentes, os limites da área e o espaçamento mínimo. Use as curvas de cobertura para avaliar se é possível reduzir o número de estações e preservar a cobertura espacial desejada."
    },
    status: {
      en: "Awaiting approval",
      "pt-BR": "Aguardando aprovação"
    },
    tags: {en: ["Survey planning", "Spatial sampling", "Gravimetry"], "pt-BR": ["Planejamento de levantamentos", "Amostragem espacial", "Gravimetria"]},
    repository: "https://github.com/ivanpereiramarques/irregular-grid-planner",
    qgisUrl: "https://plugins.qgis.org/plugins/irregular_grid_planner/",
    download: "https://github.com/ivanpereiramarques/irregular-grid-planner/releases/latest",
    doi: "10.5281/zenodo.25071984",
    video: "assets/irregular-grid-planner.mp4",
    poster: "assets/irregular-grid-planner.jpg",
    icon: "assets/irregular-grid-planner.svg"
  },
  {
    id: "brgeo-qgis",
    name: "BRGeo QGIS",
    category: "qgis-resources",
    year: 2017,
    version: "1.0.0",
    authors: "Arthur Endlein & Ivan Pereira Marques",
    description: {
      en: "QML layer styling files for the lithology layers of the Geological Map of Brazil at 1:1,000,000 scale. A collaborative project originally published in 2017.",
      "pt-BR": "Arquivos QML de simbologia para as camadas litológicas do Mapa Geológico do Brasil em escala 1:1.000.000. Projeto em coautoria publicado originalmente em 2017."
    },
    tags: {en: ["Geological cartography", "QGIS", "Symbology"], "pt-BR": ["Cartografia geológica", "QGIS", "Simbologia"]},
    repository: "https://github.com/endarthur/brgeo_qgis",
    doi: "10.5281/zenodo.836093",
    versionDoi: "10.5281/zenodo.836094",
    featured: true,
    image: "assets/brgeo-qgis.png",
    imageAlt: {
      en: "Map of Brazil in QGIS with lithological units outlined in black and distinguished by colour over a satellite basemap.",
      "pt-BR": "Mapa do Brasil no QGIS com unidades litológicas delimitadas em preto e diferenciadas por cores sobre uma base de satélite."
    },
    imageCaption: {
      en: "Lithology of Brazil styled with the BRGeo QML files in QGIS.",
      "pt-BR": "Litologia do Brasil com a simbologia QML do BRGeo aplicada no QGIS."
    }
  }
];
