import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";

const src = (path: string) => fileURLToPath(new URL(path, import.meta.url));

const reactAliases = [
  { find: /^react$/, replacement: src("./node_modules/react/index.js") },
  { find: /^react\/jsx-runtime$/, replacement: src("./node_modules/react/jsx-runtime.js") },
  { find: /^react\/jsx-dev-runtime$/, replacement: src("./node_modules/react/jsx-dev-runtime.js") },
  { find: /^react-dom$/, replacement: src("./node_modules/react-dom/index.js") },
  { find: /^react-dom\/client$/, replacement: src("./node_modules/react-dom/client.js") },
  { find: /^react-dom\/server$/, replacement: src("./node_modules/react-dom/server.node.js") },
  { find: /^react-dom\/test-utils$/, replacement: src("./node_modules/react-dom/test-utils.js") },
];

const packageAliases = [
  { find: /^@dblimp\/core$/, replacement: src("./packages/core/src/index.ts") },
  { find: /^@dblimp\/bs5$/, replacement: src("./packages/bs5/src/index.ts") },
  { find: /^@dblimp\/cms$/, replacement: src("./packages/cms/src/index.ts") },
  { find: /^@dblimp\/icomoon$/, replacement: src("./packages/icomoon/src/index.ts") },
  { find: /^@dblimp\/floating$/, replacement: src("./packages/floating/src/index.ts") },
  { find: /^@dblimp\/splide$/, replacement: src("./packages/splide/src/index.ts") },
  { find: /^@dblimp\/swiper$/, replacement: src("./packages/swiper/src/index.ts") },
];

export default defineConfig({
  root: src("."),
  plugins: [react()],
  resolve: {
    alias: [...reactAliases, ...packageAliases],
    dedupe: ["react", "react-dom"],
  },
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: ["./vitest.setup.ts"],
    css: false,
    include: ["packages/*/src/**/*.{test,spec}.{ts,tsx}"],
    exclude: ["**/node_modules/**", "**/dist/**"],
  },
});
