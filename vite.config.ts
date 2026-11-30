import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The site is served from https://sa3oodi.github.io/FireWard-progress/ (GitHub Pages project site),
// so every asset URL is built relative to that subpath.
export default defineConfig({
  base: "/FireWard-progress/",
  plugins: [react()],
  build: {
    outDir: "dist",
    assetsInlineLimit: 4096,
    sourcemap: false,
  },
});
