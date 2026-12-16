import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";
import { resolve } from "node:path";

const root = fileURLToPath(new URL(".", import.meta.url));
const bs6BootstrapJs = fileURLToPath(
  new URL("../bs6/node_modules/bootstrap/js/dist", import.meta.url)
);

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
    alias: [
      {
        find: "react",
        replacement: fileURLToPath(new URL("../../node_modules/react", import.meta.url)),
      },
      {
        find: "react-dom",
        replacement: fileURLToPath(
          new URL("../../node_modules/react-dom", import.meta.url)
        ),
      },
      {
        find: "scheduler",
        replacement: fileURLToPath(
          new URL("../../node_modules/scheduler", import.meta.url)
        ),
      },
      {
        find: "bootstrap5/css",
        replacement: fileURLToPath(
          new URL("../../node_modules/bootstrap/dist/css/bootstrap.css", import.meta.url)
        ),
      },
      {
        find: "bootstrap6/css",
        replacement: fileURLToPath(
          new URL("../bs6/node_modules/bootstrap/dist/css/bootstrap.css", import.meta.url)
        ),
      },
      {
        find: "bootstrap/js/dist/nav-overflow.js",
        replacement: `${bs6BootstrapJs}/nav-overflow.js`,
      },
      {
        find: "bootstrap/js/dist/popover.js",
        replacement: `${bs6BootstrapJs}/popover.js`,
      },
      {
        find: "bootstrap/js/dist/tooltip.js",
        replacement: `${bs6BootstrapJs}/tooltip.js`,
      },
    ],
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
