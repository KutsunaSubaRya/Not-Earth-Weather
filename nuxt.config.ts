export default defineNuxtConfig({
  modules: ['@nuxt/ui', '@nuxt/eslint'],
  app: {
    head: {
      htmlAttrs: { lang: 'zh-Hant' },
      title: 'SolarWeather 太陽系天氣預報',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
        { name: 'description', content: '太陽、地球以外的行星、矮行星、主要衛星與系外行星的天氣預報：每日更新的 NASA 資料，加上以真實平均溫度推算的 15 日模擬預報。' },
        { name: 'theme-color', content: '#07060f' }
      ],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }]
    }
  },
  css: ['~/assets/css/main.css'],
  colorMode: { preference: 'dark', fallback: 'dark', storageKey: 'solar-weather-color' },
  ui: { fonts: false },
  compatibilityDate: '2026-12-01',
  nitro: {
    prerender: { routes: ['/'] },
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
