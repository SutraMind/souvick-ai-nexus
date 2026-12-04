import { build } from "vite";
import path from "node:path";

await build({
  configFile: false,
  logLevel: "warn",
  resolve: { alias: { "@": path.resolve("src") } },
  build: {
    ssr: ".rag-check.mts",
    outDir: ".rag-check",
    emptyOutDir: true,
    minify: false,
    rollupOptions: { output: { entryFileNames: "check.mjs" } },
  },
});
