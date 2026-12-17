// Edit this file to add or update a project. No build process is needed.
window.PROJECTS = [
  {
    id: "mapstats",
    name: "MapStats",
    category: "qgis",
    year: 2026,
    version: "0.6.1",
    githubRelease: true,
    installerName: "MapStats",
    license: "GPL-3.0-only",
    featured: true,
    authors: "Ivan Pereira Marques",
    description: {
      en: "Compare raster values and point measurements across polygons in QGIS. Click an outlier in a boxplot to locate it on the map, or select a group in a scatter plot to see where those measurements occur.",
      "pt-BR": "Compare dados de rasters e de pontos entre polígonos no QGIS. Clique em um valor extremo no boxplot para localizá-lo no mapa ou selecione um grupo no gráfico de dispersão para ver onde as medições se concentram."
    },
    tags: {en: ["Zonal statistics", "Boxplots", "Exploratory analysis"], "pt-BR": ["Estatísticas zonais", "Boxplots", "Análise exploratória"]},
    repository: "https://github.com/ivanpereiramarques/mapstats",
    qgisUrl: "https://plugins.qgis.org/plugins/geo_zonal/",
    download: "https://github.com/ivanpereiramarques/mapstats/releases/latest",
    doi: "10.5281/zenodo.25317502",
    versionDoi: "10.5281/zenodo.25317945",
    icon: "assets/mapstats.svg",
    video: "assets/mapstats.mp4",
    poster: "assets/mapstats.jpg",
    videoAspectRatio: "16 / 9",
    subtitles: [
      {lang: "en", label: "English", src: "assets/mapstats.en.vtt"},
      {lang: "pt-BR", label: "Português", src: "assets/mapstats.pt-BR.vtt"}
    ],
    videoCaption: {
      en: "From scatter plot to map in Castro, Brazil · 1 min 13 s · English and Portuguese subtitles",
      "pt-BR": "Do gráfico de dispersão ao mapa em Castro (PR) · 1 min 13 s · Legendas em português e inglês"
    }
  },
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
    versionDoi: "10.5281/zenodo.25013266",
    video: "assets/geo-magic-wand.mp4",
    poster: "assets/geo-magic-wand.jpg"
  },
  {
    id: "irregular-grid-planner",
    name: "Irregular Grid Planner",
    category: "qgis",
    year: 2026,
    version: "0.2.3",
    githubRelease: true,
    license: "GPL-3.0-only",
    featured: true,
    authors: "Ivan Pereira Marques",
    description: {
      en: "Plan stations along roads and tracks for ground gravity surveys, regional soil geochemistry, mineral exploration and environmental monitoring. Compare five sampling methods that account for existing stations, survey boundaries and minimum spacing. Use coverage curves to see whether fewer stations can still meet your spatial coverage target.",
      "pt-BR": "Planeje estações ao longo de estradas e trilhas para levantamentos gravimétricos terrestres, geoquímica regional de solos, exploração mineral e monitoramento ambiental. Compare cinco métodos de amostragem considerando as estações existentes, os limites da área e o espaçamento mínimo. Use as curvas de cobertura para avaliar se é possível reduzir o número de estações e preservar a cobertura espacial desejada."
    },
    tags: {en: ["Survey planning", "Spatial sampling", "Gravimetry"], "pt-BR": ["Planejamento de levantamentos", "Amostragem espacial", "Gravimetria"]},
    repository: "https://github.com/ivanpereiramarques/irregular-grid-planner",
    qgisUrl: "https://plugins.qgis.org/plugins/irregular_grid_planner/",
    download: "https://github.com/ivanpereiramarques/irregular-grid-planner/releases/latest",
    doi: "10.5281/zenodo.25071984",
    versionDoi: "10.5281/zenodo.25109579",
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
    download: "https://github.com/endarthur/brgeo_qgis/archive/refs/tags/v1.0.0.zip",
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
  },
  {
    id: "mineral-prospectivity",
    name: "Mineral Prospectivity",
    category: "gee",
    featured: true,
    year: 2026,
    version: "0.1.0",
    license: "GPL-3.0-only",
    authors: "Ivan Pereira Marques",
    description: {
      en: "Map relative mineral favourability with Random Forest, a supervised machine learning algorithm. Train the model on your own data or explore the included example, which combines geophysical rasters with mapped iron occurrences in Mato Grosso do Sul, Brazil.",
      "pt-BR": "Mapeie a favorabilidade mineral relativa com Random Forest, um algoritmo de aprendizado de máquina supervisionado. Treine o modelo com seus próprios dados ou explore o exemplo incluído no aplicativo, que combina dados geofísicos em formato raster com ocorrências de ferro mapeadas em Mato Grosso do Sul."
    },
    image: "assets/mineral-prospectivity.png",
    imageAlt: {
      en: "Mineral favourability map of Mato Grosso do Sul, with narrow red and yellow zones against a dark blue background.",
      "pt-BR": "Mapa de favorabilidade mineral em Mato Grosso do Sul, com faixas estreitas em vermelho e amarelo sobre um fundo azul-escuro."
    },
    earthEngineUrl: "https://code.earthengine.google.com/90b63c44c2b2f01a89cf5fc5a568d937",
    repository: "https://github.com/ivanpereiramarques/mineral-prospectivity",
    doi: "10.5281/zenodo.25077982",
    versionDoi: "10.5281/zenodo.25077983"
  },
  {
    id: "spectral-lab",
    name: "Spectral Lab",
    category: "gee",
    featured: true,
    year: 2026,
    version: "0.1.0",
    license: "GPL-3.0-only",
    authors: "Ivan Pereira Marques",
    description: {
      en: "Explore Landsat 8/9 and Sentinel-2 imagery with band combinations, spectral ratios and principal component analysis. Export calculated values and component scores as GeoTIFFs.",
      "pt-BR": "Explore imagens Landsat 8/9 e Sentinel-2 com composições de bandas, razões espectrais e análise de componentes principais. Exporte valores calculados e escores dos componentes em GeoTIFF."
    },
    image: "assets/spectral-lab.png",
    imageAlt: {
      en: "False-colour satellite image with a blue and magenta basin surrounded by bright green terrain.",
      "pt-BR": "Imagem de satélite em falsa cor, com uma bacia em azul e magenta cercada por terrenos em verde vivo."
    },
    earthEngineUrl: "https://code.earthengine.google.com/a780cb10d1ffde8b6745c6f8c513b907",
    repository: "https://github.com/ivanpereiramarques/spectral-lab",
    doi: "10.5281/zenodo.25077973",
    versionDoi: "10.5281/zenodo.25077974"
  },
  {
    id: "image-classifier",
    name: "Image Classifier",
    category: "gee",
    featured: true,
    year: 2026,
    version: "0.1.0",
    license: "GPL-3.0-only",
    authors: "Ivan Pereira Marques",
    description: {
      en: "Classify Landsat or Sentinel-2 imagery with K-means clustering or train a Random Forest with labelled samples. Inspect validation metrics and export the class map.",
      "pt-BR": "Classifique imagens Landsat ou Sentinel-2 com agrupamento K-means ou treine um Random Forest com amostras rotuladas. Confira as métricas de validação e exporte o mapa de classes."
    },
    image: "assets/image-classifier.png",
    imageAlt: {
      en: "Coastal land-cover classification with green, blue and red classes and coloured sampling markers.",
      "pt-BR": "Classificação de cobertura do solo no litoral, com classes em verde, azul e vermelho e marcadores coloridos das amostras."
    },
    earthEngineUrl: "https://code.earthengine.google.com/ca5a279a8fc005b9adf06affec2fc923",
    repository: "https://github.com/ivanpereiramarques/image-classifier",
    doi: "10.5281/zenodo.25077978",
    versionDoi: "10.5281/zenodo.25077979"
  },
  {
    id: "dem-explorer",
    name: "DEM Explorer",
    category: "gee",
    featured: true,
    year: 2026,
    version: "0.1.1",
    license: "GPL-3.0-only",
    authors: "Ivan Pereira Marques",
    description: {
      en: "Explore elevation, slope and hillshade from SRTM, NASADEM and Copernicus GLO-30. Choose the resolution and projection and download aligned GeoTIFF tiles.",
      "pt-BR": "Explore elevação, declividade e relevo sombreado com SRTM, NASADEM e Copernicus GLO-30. Escolha a resolução e a projeção e baixe os blocos GeoTIFF na mesma grade."
    },
    image: "assets/dem-explorer.png",
    imageAlt: {
      en: "Elevation map with green valleys, brown slopes and pale high ground over satellite imagery.",
      "pt-BR": "Mapa de elevação com vales verdes, encostas marrons e terrenos altos claros sobre uma imagem de satélite."
    },
    earthEngineUrl: "https://code.earthengine.google.com/a94b7329ee469312b8ab1215c5379d52",
    repository: "https://github.com/ivanpereiramarques/dem-explorer",
    doi: "10.5281/zenodo.25077984",
    versionDoi: "10.5281/zenodo.25078511"
  },
  {
    id: "sei-batch",
    name: "SEI Batch",
    category: "other",
    featured: true,
    year: 2026,
    version: "0.3.1",
    githubRelease: true,
    license: "GPL-3.0-only",
    authors: "Ivan Pereira Marques",
    description: {
      en: "Brazilian public agencies use SEI (Sistema Eletrônico de Informações, or Electronic Information System) to manage administrative case files and share documents between departments. SEI Batch is an independent browser extension for the Geological Survey of Brazil’s SEI site. After a field trip, for example, you can review several invoices together. The extension adds each PDF to the same case as a separate document.",
      "pt-BR": "Órgãos públicos brasileiros usam o Sistema Eletrônico de Informações (SEI) para gerir processos administrativos, assinar documentos e encaminhá-los entre unidades. O SEI Batch é uma extensão independente para o SEI do Serviço Geológico do Brasil (SGB). Na prestação de contas de uma viagem de campo, por exemplo, você revisa várias notas fiscais de uma só vez e inclui cada PDF como um documento separado no mesmo processo."
    },
    tags: {en: ["Browser extension", "Batch PDF upload"], "pt-BR": ["Extensão de navegador", "Inclusão de PDFs em lote"]},
    repository: "https://github.com/ivanpereiramarques/sei-batch",
    download: "https://github.com/ivanpereiramarques/sei-batch/releases/latest",
    doi: "10.5281/zenodo.25109813",
    versionDoi: "10.5281/zenodo.25109814",
    video: "assets/sei-batch.mp4",
    poster: "assets/sei-batch.svg",
    videoAspectRatio: "16 / 9",
    subtitles: [
      {lang: "en", label: "English", src: "assets/sei-batch.en.vtt"},
      {lang: "pt-BR", label: "Português", src: "assets/sei-batch.pt-BR.vtt"}
    ],
    videoCaption: {
      en: "Four invoices in one batch · 1 min 22 s · Subtitles in English and Portuguese",
      "pt-BR": "Quatro notas fiscais em um lote · 1 min 22 s · Legendas em português e inglês"
    }
  }
];
