import mdx from "@mdx-js/rollup";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import rehypeSlug from "rehype-slug";
import remarkFrontmatter from "remark-frontmatter";
import remarkGfm from "remark-gfm";
import remarkMdxFrontmatter from "remark-mdx-frontmatter";
import { VitePWA } from "vite-plugin-pwa";
import { defineConfig } from "vitest/config";

import {
  agentKit,
  markdownNegotiation,
  notFoundShell,
  pagesWorker,
  rehypeToc,
  seo,
} from "./vite/index.ts";

/**
 * Vite configuration.
 *
 * @see {@link https://vitejs.dev/config Vite documentation}
 */
export default defineConfig({
  plugins: [
    {
      enforce: "pre",
      ...mdx({
        include: /\.mdx?$/,
        format: "detect",
        remarkPlugins: [
          remarkGfm,
          remarkFrontmatter,
          [remarkMdxFrontmatter, { name: "metadata" }],
        ],
        rehypePlugins: [rehypeSlug, rehypeToc],
      }),
    },
    react(),
    tailwindcss(),
    seo(),
    notFoundShell(),
    markdownNegotiation(),
    pagesWorker(),
    agentKit(),
    VitePWA({
      disable: process.env.TAURI_ENV_PLATFORM !== undefined,
      registerType: "autoUpdate",
      includeManifestIcons: false,
      manifest: {
        name: "Rhumb - Flowcharts by standard",
        short_name: "Rhumb",
        description:
          "Draw flowcharts from Mermaid-like text in the style required by standards.",
        categories: ["productivity", "developer", "utilities", "design"],
        lang: "en",
        start_url: "/",
        scope: "/",
        id: "/",
        background_color: "#09090b",
        theme_color: "#09090b",
        display: "standalone",
        display_override: [
          "standalone",
          "minimal-ui",
          "window-controls-overlay",
        ],
        orientation: "any",
        icons: [
          //<editor-fold desc="Icons" defaultstate="collapsed">
          {
            src: "/assets/icon-192.png",
            sizes: "192x192",
            type: "image/png",
            purpose: "any",
          },
          {
            src: "/assets/icon-512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "any",
          },
          {
            src: "/assets/icon-512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable",
          },
          //</editor-fold>
        ],
        screenshots: [
          //<editor-fold desc="Desktop (wide)" defaultstate="collapsed">
          {
            src: "/assets/screenshots/desktop-banner.webp",
            sizes: "1920x1080",
            type: "image/webp",
            form_factor: "wide",
            label: "Rhumb banner",
          },
          {
            src: "/assets/screenshots/desktop-code-tab.webp",
            sizes: "1920x1080",
            type: "image/webp",
            form_factor: "wide",
            label: "Editor tab with code input and diagram output",
          },
          {
            src: "/assets/screenshots/desktop-library-tab.webp",
            sizes: "1920x1080",
            type: "image/webp",
            form_factor: "wide",
            label: "Library tab with saved diagrams and search input",
          },
          {
            src: "/assets/screenshots/desktop-docs-tab.webp",
            sizes: "1920x1080",
            type: "image/webp",
            form_factor: "wide",
            label: "Documentation tab with Markdown content",
          },
          {
            src: "/assets/screenshots/desktop-config-tab.webp",
            sizes: "1920x1080",
            type: "image/webp",
            form_factor: "wide",
            label: "Configuration tab with settings",
          },
          //</editor-fold>
          //<editor-fold desc="Mobile (narrow)" defaultstate="collapsed">
          {
            src: "/assets/screenshots/mobile-banner.webp",
            sizes: "1179x2556",
            type: "image/webp",
            form_factor: "narrow",
            label: "Rhumb banner",
          },
          {
            src: "/assets/screenshots/mobile-code-tab.webp",
            sizes: "1179x2556",
            type: "image/webp",
            form_factor: "narrow",
            label: "Editor tab with code input and diagram output",
          },
          {
            src: "/assets/screenshots/mobile-library-tab.webp",
            sizes: "1179x2556",
            type: "image/webp",
            form_factor: "narrow",
            label: "Library tab with saved diagrams and search input",
          },
          {
            src: "/assets/screenshots/mobile-docs-tab.webp",
            sizes: "1179x2556",
            type: "image/webp",
            form_factor: "narrow",
            label: "Documentation tab with Markdown content",
          },
          {
            src: "/assets/screenshots/mobile-config-tab.webp",
            sizes: "1179x2556",
            type: "image/webp",
            form_factor: "narrow",
            label: "Configuration tab with settings",
          },
          //</editor-fold>
        ],
      },
      workbox: {
        globPatterns: ["**/*.{js,css,html,ico,png,webp,svg,woff2}"],
        globIgnores: [
          "404.html",
          "_worker.js",
          "sw-precache-vary.js",
          "assets/og-image.png",
          "assets/banner-*.png",
          "assets/screenshots/mobile-*.webp",
          "assets/screenshots/desktop-banner.webp",
        ],
        importScripts: ["sw-precache-vary.js"],
        navigateFallbackDenylist: [
          /\/[^/]+\.[a-z0-9]+$/i,
          /^\/\.well-known\//,
          /^\/agents\//,
        ],
      },
    }),
  ],

  server: {
    host: process.env.TAURI_DEV_HOST ?? false,
  },

  resolve: {
    tsconfigPaths: true,
  },

  build: {
    target: "es2024",

    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: "react",
              test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/,
            },
            { name: "base-ui", test: /node_modules[\\/]@base-ui[\\/]/ },
            {
              name: "codemirror",
              test: /node_modules[\\/](@codemirror|@lezer|@uiw|codemirror|style-mod|w3c-keyname|crelt)[\\/]/,
            },
            { name: "matter", test: /node_modules[\\/]matter-js[\\/]/ },
            { name: "vendor", test: /node_modules/ },
          ],
        },
      },
    },
  },

  test: {
    environment: "node",
    include: ["src/**/*.test.{ts,tsx}"],
    setupFiles: ["./src/shared/lib/testing/setup.ts"],
  },
});
