import react from "@astrojs/react";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://stamps.forgeron.sh",
  server: { port: 5180 },
  integrations: [react()],
  // The kit is a release tarball and the stamps a workspace package of TypeScript sources: Vite
  // bundles both, in every environment (Node cannot load the sources).
  vite: {
    ssr: { noExternal: [/^@forgeron\//] },
    environments: { prerender: { resolve: { noExternal: [/^@forgeron\//] } } },
  },
});
