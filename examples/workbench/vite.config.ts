// 允许示例从同一仓库读取组件源码，预览服务仅绑定本机。
// Created on 2026-12-30
// @author: https://github.com/Linmoqian
import { defineConfig } from "vite";

export default defineConfig({
  esbuild: { jsx: "automatic" },
  server: { fs: { allow: ["../.."] } },
  build: {
    rollupOptions: {
      onwarn(warning, warn) {
        if (warning.code === "MODULE_LEVEL_DIRECTIVE" && warning.message.includes("use client")) return;
        warn(warning);
      },
    },
  },
});
