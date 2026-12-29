export default defineNuxtConfig({
  modules: ['@nuxt/ui', '@nuxt/eslint'],
  app: {
    head: {
      htmlAttrs: { lang: 'zh-Hant' },
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
        { name: 'theme-color', content: '#07060f' }
      ],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }]
    }
  },
  css: ['~/assets/css/main.css'],
  colorMode: { preference: 'dark', fallback: 'dark', storageKey: 'solar-weather-color' },
  ui: { fonts: false },
  experimental: { payloadExtraction: false },
  compatibilityDate: '2026-12-01',
  nitro: {
    prerender: { crawlLinks: true, routes: ['/', '/sitemap.xml'] },
    storage: { weather: { driver: 'fs', base: './.data/weather' } },
    devStorage: { weather: { driver: 'fs', base: './.data/weather' } }
  },
  eslint: { config: { stylistic: { commaDangle: 'never', braceStyle: '1tbs' } } },
  icon: {
    clientBundle: {
      scan: {
        globInclude: ['app/**/*.{vue,ts,json}', 'server/**/*.ts'],
        globExclude: ['node_modules', '.nuxt', '.output']
      }
    }
  }
})
