
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import { VitePWA } from "vite-plugin-pwa";
import marcaAutoral from "./ferramentas/marca-autoral.mjs";

const pagina = (p) => fileURLToPath(new URL(p, import.meta.url));

export default defineConfig({
  /* caminhos relativos: o app funciona em https://gd-root.github.io/round-fantasma/ ou em qualquer outra pasta */
  base: "./",
  /* três páginas: a entrada do Arena, o Shadowboxing (boxe/) e a Academia (academia/) */
  build: {
    target: "es2020",
    rollupOptions: {
      input: { arena: pagina("./index.html"), boxe: pagina("./boxe/index.html"), academia: pagina("./academia/index.html") },
    },
  },
  plugins: [
    marcaAutoral({ app: "Arena", id: 0x7fc8feaa }),
    VitePWA({
      /* o manifest (do Arena) e os ícones ficam em public/ */
      manifest: false,
      injectRegister: false,
      registerType: "autoUpdate",
      filename: "sw.js",
      workbox: {
        globPatterns: ["**/*.{html,js,css,png,jpg,webmanifest,json}"],
        maximumFileSizeToCacheInBytes: 3 * 1024 * 1024,
        cleanupOutdatedCaches: true,
        clientsClaim: true,
        skipWaiting: true,
        /* cada página (entrada, boxe/ e academia/) fica guardada inteira; não há página de reserva */
        navigateFallback: null,
        runtimeCaching: [
          {
            /* as letras do Google Fonts ficam guardadas depois da primeira abertura com internet */
            urlPattern: /^https:\/\/fonts\.(googleapis|gstatic)\.com\/.*/,
            handler: "CacheFirst",
            options: {
              cacheName: "fontes",
              expiration: { maxEntries: 20, maxAgeSeconds: 60 * 60 * 24 * 365 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
        ],
      },
    }),
  ],
  test: {
    include: ["tests/**/*.test.js"],
  },
});
