import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("../..", import.meta.url));

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3002,
    host: "127.0.0.1",
  },
  preview: {
    port: 3002,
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
    },
    dedupe: ["react", "react-dom"],
  },
});
