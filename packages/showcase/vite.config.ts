import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";
import { resolve } from "node:path";

const root = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
  plugins: [react()],
  server: {
    port: 4399,
    host: "127.0.0.1",
  },
  preview: {
    port: 4399,
    host: "127.0.0.1",
  },
  resolve: {
    alias: {
      react: fileURLToPath(new URL("../../node_modules/react", import.meta.url)),
      "react-dom": fileURLToPath(
        new URL("../../node_modules/react-dom", import.meta.url)
      ),
      scheduler: fileURLToPath(
        new URL("../../node_modules/scheduler", import.meta.url)
      ),
      "bootstrap5/css": fileURLToPath(
        new URL("../../node_modules/bootstrap/dist/css/bootstrap.css", import.meta.url)
      ),
      "bootstrap6/css": fileURLToPath(
        new URL("../bs6/node_modules/bootstrap/dist/css/bootstrap.css", import.meta.url)
      ),
    },
    dedupe: ["react", "react-dom"],
  },
  build: {
    outDir: "dist",
    rollupOptions: {
      input: {
        main: resolve(root, "index.html"),
        preview: resolve(root, "preview.html"),
      },
    },
  },
});
