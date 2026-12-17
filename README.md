# Página pessoal — Ivan Pereira Marques

Site estático, sem dependências externas e sem processo de compilação. Abra `index.html` para visualizar localmente.

## Publicação no GitHub Pages

1. Crie o repositório público `ivanpereiramarques.github.io`, vazio.
2. Envie os arquivos e a pasta `assets` **na raiz** do repositório (não dentro de uma pasta adicional).
3. Em Settings → Pages, selecione Deploy from a branch, branch `main`, pasta `/ (root)` e Save.
4. Quando o deploy estiver concluído, abra https://ivanpereiramarques.github.io/.

## Atualizar o catálogo

Para incluir outro software, copie um objeto da lista em `projects.js` e atribua um `id` único. Preencha nome, categoria, ano, versão e autoria, e inclua a descrição e as etiquetas em `en` e `pt-BR`. Categorias: `qgis`, `qgis-resources`, `gee`, `other`. Os campos `download`, `doi`, `versionDoi`, `license`, `video`, `poster` e `featured` são opcionais. Para vídeos, coloque o MP4 e a imagem de capa em `assets` e indique seus caminhos relativos. O arquivo `script.js` monta os cartões e traduz a interface; `style.css` controla o visual.

Para acompanhar as releases de um repositório público do GitHub, defina `githubRelease: true`, informe a URL do repositório em `repository` e use o link permanente terminado em `/releases/latest` em `download`. O cartão exibe `version` imediatamente e consulta a API pública uma vez por carregamento. Se a consulta falhar, inclusive sem internet, a versão configurada continua visível. Projetos sem essa opção usam a versão cadastrada. Em `doi`, informe o identificador geral do software, sem o prefixo `https://doi.org/`.

O catálogo exibe QGIS (plugins e recursos), Google Earth Engine e Outros projetos, nessa ordem. O SEI Batch usa a categoria `other`. Para personalizar a legenda abaixo do vídeo, preencha `videoCaption` em `en` e `pt-BR`. A mensagem de seção vazia desaparece quando o primeiro projeto é adicionado.

Para um app `gee`, defina `earthEngineUrl` com o link gerado por **Get Link** no Code Editor a partir de `src/app.js` da tag publicada. Use a conta pessoal do autor para gerar o link. Mantenha `version`, `versionDoi` e o link do editor associados à mesma versão. Atualize os três ao divulgar uma nova release do app. O campo `doi` identifica o projeto ao longo das versões.

Cada projeto conserva sua própria licença. Os vídeos de demonstração são materiais de apresentação. O player do SEI Batch usa a gravação original de 1 min 22 s. Os arquivos de legenda WebVTT ficam em `assets`, separados do MP4. O idioma ativo da página define a legenda padrão. Ao substituir o vídeo, confira a duração, o enquadramento, as permissões de divulgação e a sincronia das duas legendas.

O vídeo do MapStats dura 1 min 13 s e usa a mesma seleção de legendas do SEI Batch. O campo `installerName` limita a contagem do GitHub ao instalador de cada versão, como `MapStats-0.6.1.zip`. Para um plugin que ainda aguarda aprovação, use `qgisWhenListed: true` até a primeira contagem no catálogo. Após a aprovação, remova esse campo para manter o botão do QGIS visível mesmo quando as estatísticas estiverem indisponíveis. Ao atualizar `version`, confira se `versionDoi` corresponde à versão publicada.
