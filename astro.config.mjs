import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// Canonical links and the JSON-LD build their addresses from this.
const site = "https://autoserwisantosiak.pl/";
// A preview build for showing the site under a path of another domain
// (BASE_PATH=/warsztat, see .github/workflows/podglad.yml); empty for the
// real site at the domain's root.
const base = process.env.BASE_PATH || "/";

export default defineConfig({
  site,
  base,
  trailingSlash: "always",
  // The page is short; the whole stylesheet in the HTML saves a request
  // before the first paint.
  build: { inlineStylesheets: "always" },
  // No data URIs: Vite would inline small fonts (an unused greek-ext one)
  // into the inline CSS, which every visit then downloads.
  vite: { plugins: [tailwindcss()], build: { assetsInlineLimit: 0 } },
});
