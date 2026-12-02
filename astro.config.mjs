// @ts-check
import { defineConfig } from "astro/config";
import netlify from "@astrojs/netlify/functions";
import sitemap from "@astrojs/sitemap";

import react from "@astrojs/react";
import partytown from "@astrojs/partytown";
import markdoc from "@astrojs/markdoc";

// https://astro.build/config
export default defineConfig({
  site: "https://simplelanguagecentre.com",
  integrations: [react(), partytown(), markdoc(), sitemap()],
  output: "static",
  //output: "server",
  //adapter: netlify(), // must be inside the config object
  // also inside the config object
});
