import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// Canonical links and the JSON-LD build their addresses from this.
const site = "https://autoserwisantosiak.pl/";

export default defineConfig({
  site,
  trailingSlash: "always",
  // The page is short; the whole stylesheet in the HTML saves a request
  // before the first paint.
  build: { inlineStylesheets: "always" },
  vite: { plugins: [tailwindcss()] },
});
