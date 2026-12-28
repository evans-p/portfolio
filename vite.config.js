import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Served from https://evans-p.github.io/portfolio/ (GitHub Pages project site)
export default defineConfig({
  base: "/portfolio/",
  plugins: [react()],
  build: {
    outDir: "build",
  },
  server: {
    port: 3000,
    open: true,
  },
});
