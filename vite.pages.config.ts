// Static export config used only for GitHub Pages (SutraMind.github.io).
// The normal build (vite.config.ts) stays untouched and keeps targeting SSR hosting.
// Usage: npx vite build --config vite.pages.config.ts
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  nitro: {
    preset: "node",
  },
  tanstackStart: {
    server: { entry: "server" },
  },
});
