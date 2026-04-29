import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "path";

const rootDir = new URL('.', import.meta.url).pathname;

export default defineConfig({
  plugins: [react()],
  root: "./",
  build: {
    outDir: "dist",
    rollupOptions: {
      input: {
        main: resolve(rootDir, "index.html"),
      },
    },
  },
  server: {
    port: 3000,
    open: true,
  },
});