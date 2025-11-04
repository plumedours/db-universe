import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: "autoUpdate",
      workbox: {
        globPatterns: ["**/*.{js,css,html,ico,png,svg}"],
      },
      manifest: {
        name: "Dragon Ball Universe",
        short_name: "DB Universe",
        description: "Explore the Dragon Ball universe",
        theme_color: "#FF8C00",
        icons: [
          {
            src: "/android-chrome-192x192.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "/android-chrome-512x512.png",
            sizes: "512x512",
            type: "image/png",
          },
        ],
      },
    }),
  ],
  server: {
    proxy: {
      "/db-api": {
        target: "https://www.dragonball-api.com",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/db-api/, "/api"),
        secure: false,
      },
    },
  },
});
