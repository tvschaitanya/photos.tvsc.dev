import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://photos.tvsc.dev",
  devToolbar: {
    enabled: false,
  },
  integrations: [sitemap()],
  vite: {
    ssr: {
      noExternal: ["smartypants"],
    },
  },
});
