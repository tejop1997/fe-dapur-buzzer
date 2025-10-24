import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxt/image', '@nuxt/icon', '@pinia/nuxt', 'pinia-plugin-persistedstate'],
  imports: {
    dirs: ['app/stores'],
  },

  css: ['~/assets/css/main.css'],
  vite: {
    plugins: [tailwindcss()],
  },

  runtimeConfig: {
    public: {
      BASE_API_URL: 'https://be-dapur-buzzer.vercel.app/',
    },
  },
})
