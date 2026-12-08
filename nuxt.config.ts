export default defineNuxtConfig({
  compatibilityDate: '2026-12-04',
  modules: ['@nuxt/ui', '@nuxtjs/i18n'],
  css: ['~/assets/css/main.css'],
  devtools: { enabled: false },
  colorMode: { preference: 'dark', fallback: 'dark' },
  ui: { fonts: false },
  runtimeConfig: {
    public: {
      contact: {
        whatsapp: '', email: '', phone: '',
        instagram: '', tiktok: '', linkedin: '', youtube: ''
      }
    }
  },
  icon: { clientBundle: { scan: true }, serverBundle: { collections: ['lucide'] } },
  i18n: {
    baseUrl: 'http://127.0.0.1:3100',
    defaultLocale: 'en', strategy: 'prefix_except_default', detectBrowserLanguage: false,
    locales: [
      { code: 'en', language: 'en', name: 'English', file: 'en.json', dir: 'ltr' },
      { code: 'ar', language: 'ar', name: 'العربية', file: 'ar.json', dir: 'rtl' }
    ]
  },
  nitro: { publicAssets: [{ dir: 'public' }], prerender: { routes: ['/', '/ar'] } },
  app: { head: { link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }, { rel: 'preload', href: '/fonts/Nexa-Heavy.ttf', as: 'font', type: 'font/ttf', crossorigin: 'anonymous' }], meta: [{ name: 'theme-color', content: '#1D1927' }] } }
})



