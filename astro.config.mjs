// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://noctane.github.io",
  base: "/site-cv",
  cacheDir: process.env.ASTRO_CACHE_DIR ?? "./node_modules/.astro",
  vite: { plugins: [tailwindcss()] },
});
