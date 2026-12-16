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

const packageDirs = [
  "core",
  "bs5",
  "bs6",
  "cms",
  "icomoon",
  "floating",
  "splide",
  "swiper",
  "chartjs",
  "dnd",
  "konva",
  "react-pdf",
  "tabulator",
  "youtube",
  "editor",
];

const packageAliases = packageDirs.flatMap((name) => [
  {
    find: new RegExp(`^@dblimp/${name}$`),
    replacement: src(`./packages/${name}/src/index.ts`),
  },
  {
    find: new RegExp(`^@dblimp/${name}/(.*)$`),
    replacement: src(`./packages/${name}/src/$1`),
  },
]);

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
