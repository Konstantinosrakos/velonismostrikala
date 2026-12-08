// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import mdx from "@astrojs/mdx";
import rehypeBaseLinks from "./src/lib/rehype-base-links.mjs";

// Showcase build on GitHub Pages (project site). For the real domain later:
//   site: "https://www.velonismostrikala.gr", base: "/", add public/CNAME, set SHOWCASE=false in src/lib/site.ts
const SITE = "https://konstantinosrakos.github.io";
const BASE = "/velonismostrikala";

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: "always",
  // Fetch a page when its link is hovered or focused, so navigation feels instant
  prefetch: { prefetchAll: true },
  markdown: {
    rehypePlugins: [[rehypeBaseLinks, { base: BASE }]],
  },
  integrations: [react(), mdx(), sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
