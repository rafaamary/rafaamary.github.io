# Portfólio · Rafaela Amary

Site pessoal em Nuxt 4, gerado como estático. Paleta e tipografia do design system do My Planner 2027 / Dupla.

```sh
npm install
npm run dev        # http://localhost:3000
npm run generate   # gera o site estático em .output/public
```

Todo o conteúdo (projetos, trajetória, stack, contato) fica em `data/site.ts`; a página é `app.vue` e o estilo `assets/css/site.css`.

Publicado em https://rafaamary.github.io pelo GitHub Pages: cada push no `main` roda `.github/workflows/deploy.yml`, que gera o site e publica `.output/public`.
