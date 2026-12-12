import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
export default defineConfig({
  site: process.env.SITE_URL || "https://joakimarvidsson.github.io",
  trailingSlash: "always",
  integrations: [sitemap()],
});
