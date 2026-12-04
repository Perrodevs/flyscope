import { defineConfig } from "vite";
import { readFileSync } from "node:fs";
const documents = {
  "ANATOMY.md": "docs/ANATOMY.md",
  "GALLERY.md": "docs/GALLERY.md",
  "SCIENCE.md": "docs/SCIENCE.md",
  "THIRD_PARTY_NOTICES.md": "THIRD_PARTY_NOTICES.md",
};
// Keep a single source of truth for the in-app credits and the repository.
export default defineConfig({
  base: "/flyscope/",
  plugins: [
    {
      name: "scientific-credits",
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          const name = req.url
            ?.split("?")[0]
            .match(/^\/(?:flyscope\/)?credits\/([A-Z_]+\.md)$/)?.[1];
          if (!name || !Object.hasOwn(documents, name)) return next();
          res.setHeader("Content-Type", "text/plain; charset=utf-8");
          res.end(readFileSync(documents[name]));
        });
      },
      generateBundle() {
        this.emitFile({
          type: "asset",
          fileName: "licenses/flyscope.txt",
          source: readFileSync("LICENSE"),
        });
        for (const [name, path] of Object.entries(documents))
          this.emitFile({
            type: "asset",
            fileName: "credits/" + name,
            source: readFileSync(path),
          });
      },
    },
  ],
  build: {
    rollupOptions: { output: { manualChunks: { graphics: ["three"] } } },
  },
});
