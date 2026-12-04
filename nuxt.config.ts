export default defineNuxtConfig({
  compatibilityDate: '2026-12-04',
  modules: ['@nuxt/ui', '@nuxtjs/i18n'],
  css: ['~/assets/css/main.css'],
  devtools: { enabled: false },
  colorMode: { preference: 'dark', fallback: 'dark' },
  ui: { fonts: false },
  icon: { clientBundle: { scan: true }, serverBundle: { collections: ['lucide'] } },
  i18n: {
    baseUrl: 'https://magicey-creative.abdullah-aldakkak203.chatgpt.site',
    defaultLocale: 'en', strategy: 'prefix_except_default', detectBrowserLanguage: false,
    locales: [
      { code: 'en', language: 'en', name: 'English', file: 'en.json', dir: 'ltr' },
      { code: 'ar', language: 'ar', name: 'العربية', file: 'ar.json', dir: 'rtl' }
    ]
  },
  nitro: { prerender: { routes: ['/', '/ar'] } },
  app: { head: { meta: [{ name: 'theme-color', content: '#1D1927' }] } }
})
