export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  srcDir: '.',
  devtools: { enabled: false },
  // Same type system as Dupla and My Planner, served by the site itself (no Google Fonts request).
  css: [
    '@fontsource/playfair-display/400.css',
    '@fontsource/playfair-display/400-italic.css',
    '@fontsource/dm-serif-display/400.css',
    '@fontsource/jost/400.css',
    '@fontsource/jost/500.css',
    '@fontsource/jost/600.css',
    '~/assets/css/site.css',
  ],
  app: {
    head: {
      htmlAttrs: { lang: 'pt-BR', style: 'color-scheme: dark' },
      title: 'Rafaela Amary · Desenvolvedora Backend',
      meta: [
        { name: 'description', content: 'Desenvolvedora backend com Ruby on Rails e PostgreSQL. APIs em produção na Qeevo desde 2021 e produtos próprios do banco ao app.' },
        { name: 'theme-color', content: '#120A0D' },
        { property: 'og:title', content: 'Rafaela Amary · Desenvolvedora Backend' },
        { property: 'og:description', content: 'Ruby on Rails, PostgreSQL e produtos completos, do banco ao app.' },
      ],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    },
  },
})
