import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  app: {
    head: {
      htmlAttrs: {
        lang: 'id'
      },
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600&family=Montserrat:wght@300;400;600&family=Noto+Serif:ital,wght@0,100..900;1,100..900&display=swap'
        },
  {
          rel: 'icon',
          type: 'image/x-icon',
          href: '/favicon.ico'
        }
      ]
    }
  },
  css: ['./app/assets/css/main.css'],
  vite: {
    plugins: [
      tailwindcss(),
    ],
  },
  runtimeConfig: {
    public: {
      domain: process.env.DOMAIN,
      phoneNumber: process.env.WHATSAPP_NUMBER,
    },
  },
  site: {
    url: 'https://nafarent.com',
    name: 'NafaRent'
  },

  $production: {
    routeRules: {
      // Halaman utama: ISR cache di edge Vercel, revalidasi setiap 1 jam (3600s)
      '/': { isr: 3600 },
      // Halaman katalog sewa mobil
      '/car': { isr: 3600 },
      // Halaman detail masing-masing unit mobil
      '/car/**': { isr: 3600 },
    },
  },

  modules: [
    '@nuxtjs/sitemap'
  ]
})
