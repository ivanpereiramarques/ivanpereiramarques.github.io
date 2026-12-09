# Página pessoal — Ivan Pereira Marques

Site estático, sem dependências externas e sem processo de compilação. Abra `index.html` para visualizar localmente.

## Publicação no GitHub Pages

1. Crie o repositório público `ivanpereiramarques.github.io`, vazio.
2. Envie os arquivos e a pasta `assets` **na raiz** do repositório (não dentro de uma pasta adicional).
3. Em Settings → Pages, selecione Deploy from a branch, branch `main`, pasta `/ (root)` e Save.
4. Quando o deploy estiver concluído, abra https://ivanpereiramarques.github.io/.

## Atualizar o catálogo

Edite apenas `projects.js`: copie um objeto existente, troque os campos e mantenha a sintaxe JavaScript. Categorias: `qgis`, `qgis-resources`, `gee`, `other`. Os campos `download`, `doi`, `versionDoi`, `license`, `video`, `poster` e `featured` são opcionais. Para vídeos, coloque o MP4 e a imagem de capa em `assets` e indique seus caminhos relativos. O arquivo `script.js` monta os cartões e traduz a interface; `style.css` controla o visual.

Cada projeto conserva sua própria licença. O vídeo de demonstração fornecido pelo autor é incluído como material de apresentação. Confira se todos os dados visíveis no vídeo podem ser divulgados publicamente. O site não depende de APIs nem consulta métricas automaticamente. O catálogo inicial contém apenas os dois projetos publicados.
