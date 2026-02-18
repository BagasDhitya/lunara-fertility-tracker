export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",

  app: {
    head: {
      title: "Lunara – Private Menstrual & Fertility Tracker",
      meta: [
        {
          name: "description",
          content: "Private menstrual & fertility tracker",
        },
        { name: "theme-color", content: "#f472b6" },
      ],
      link: [
        // 🔥 favicon browser
        { rel: "icon", href: "/favicon.ico" },
        {
          rel: "icon",
          type: "image/png",
          sizes: "32x32",
          href: "/favicon.png",
        },

        // 🍎 iOS
        { rel: "apple-touch-icon", href: "/icon-192.png" },
      ],
    },
  },

  devtools: { enabled: true },

  css: ["~/assets/css/main.css"],

  modules: [
    "@pinia/nuxt",
    "@nuxtjs/tailwindcss",
    "@vite-pwa/nuxt",
    "@vueuse/motion",
  ],

  pwa: {
    registerType: "autoUpdate",

    // ⛔ penting supaya favicon tidak ke-cache brutal saat dev
    devOptions: {
      enabled: true,
    },

    manifest: {
      name: "Lunara",
      short_name: "Lunara",
      description: "Private menstrual & fertility tracker",
      theme_color: "#f472b6",
      background_color: "#ffffff",
      display: "standalone",
      start_url: "/",
      icons: [
        {
          src: "/icon-192.png",
          sizes: "192x192",
          type: "image/png",
        },
        {
          src: "/icon-512.png",
          sizes: "512x512",
          type: "image/png",
        },
        {
          src: "/icon-512.png",
          sizes: "512x512",
          type: "image/png",
          purpose: "maskable",
        },
      ],
    },
  },
});
