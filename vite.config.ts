// 构建独立 ESM 与合并样式，复用宿主的 React 实例。
// Created on 2026-12-30
// @author: https://github.com/Linmoqian
import { defineConfig } from "vite";
import { readFileSync } from "node:fs";

export default defineConfig({
  plugins: [{
    name: "standalone-theme",
    generateBundle() {
      this.emitFile({
        type: "asset",
        fileName: "theme.css",
        source: readFileSync("src/theme.css", "utf8"),
      });
    },
  }],
  esbuild: { jsx: "automatic" },
  build: {
    lib: {
      entry: "bundle.ts",
      formats: ["es"],
      fileName: () => "index.js",
      cssFileName: "style",
    },
    rollupOptions: {
      external: (id) => /^(react|react-dom|motion|lucide-react)(\/|$)/.test(id),
    },
  },
});
