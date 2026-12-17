import { resolve } from "node:path";
import { defineConfig, lazyPlugins } from "vite-plus";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: lazyPlugins(() => [
    react(),
    tailwindcss(),
    VitePWA({
      strategies: "generateSW",
      injectRegister: false,
      registerType: "prompt",
      manifest: false,
      workbox: {
        cacheId: "mfqc-onboard",
        globPatterns: ["**/*.{html,js,css,svg,png,jpg,jpeg,webp,woff2}"],
        navigateFallback: null,
        directoryIndex: "index.html",
        ignoreURLParametersMatching: [/^(poster|layout|print-pdf)$/, /^utm_/, /^fbclid$/],
        cleanupOutdatedCaches: true,
        clientsClaim: true,
        skipWaiting: false,
      },
    }),
  ]),
  base: process.env.NODE_ENV === "production" ? "/ONBOARD-2026-02/" : "/",
  fmt: {
    ignorePatterns: ["dist/**", ".agents/skills/react-email/**"],
  },
  lint: {
    ignorePatterns: ["dist/**"],
    plugins: ["react", "typescript", "oxc"],
    options: {
      typeAware: true,
      typeCheck: true,
    },
    rules: {
      "react/rules-of-hooks": "error",
      "react/only-export-components": ["warn", { allowConstantExport: true }],
    },
  },
  build: {
    target: "esnext",
    cssMinify: "lightningcss",
    modulePreload: {
      polyfill: false,
    },
    rolldownOptions: {
      input: {
        main: resolve(import.meta.dirname, "index.html"),
        posters: resolve(import.meta.dirname, "posters/index.html"),
      },
      output: {
        manualChunks(id) {
          if (id.includes("node_modules/reveal.js")) {
            return "reveal";
          }
          if (id.includes("node_modules/react") || id.includes("node_modules/scheduler")) {
            return "react";
          }
          if (id.includes("node_modules/@tanstack/") || id.includes("node_modules/d3-")) {
            return "charts";
          }
        },
      },
    },
  },
});
