export default defineNuxtConfig({
  modules: ['@nuxt/ui'],
  css: ['~/assets/css/main.css'],
  app: { head: { htmlAttrs: { lang: 'en' }, title: "Jauharian's Portfolio", meta: [{ name: 'description', content: 'Portfolio of Septian Jauhariansyah - Full Stack Developer & Associate Data Scientist' }], link: [{ rel: 'stylesheet', href: '/legacy/archive.css' }, { rel: 'icon', href: '/images/icon.webp' }] } },
  compatibilityDate: '2026-12-27',
  devtools: { enabled: false },
  nitro: { prerender: { routes: ['/', '/about', '/work', '/work/page/2', '/work/page/3', '/wordpress-themes', '/services', '/contact'] } }
})
