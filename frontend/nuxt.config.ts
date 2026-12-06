export default defineNuxtConfig({
  compatibilityDate: '2025-05-15',
  modules: ['@nuxtjs/tailwindcss'],
  css: ['~/assets/css/main.css'],
  runtimeConfig: {
    // Core backend engine (Cloudflare Worker + LLM selection + verification) is closed-source.
    // Point this to your private backend service if self-hosting a custom engine.
    workerBaseUrl: process.env.WORKER_BASE_URL || '',
  },
  app: {
    head: {
      title: 'Retail-AI-Agent (Open-Core)',
      meta: [
        { name: 'description', content: 'Retail AI Agent Open-Core Frontend built with Nuxt 3 and streaming SSE recommendations.' },
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico?v=20260930b', sizes: 'any' },
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg?v=20260930b' },
        { rel: 'icon', type: 'image/png', href: '/favicon.png?v=20260930b' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png?v=20260930b' },
      ],
    },
  },
})
