/// <reference types="vitest/config" />
import { fileURLToPath, URL } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { optimizeImages } from "./vite-plugins/optimize-images.ts";

const src = (path: string) => fileURLToPath(new URL(`./src/${path}`, import.meta.url));

export default defineConfig({
  plugins: [react(), optimizeImages()],
  server: {
    proxy: {
      "/api": "http://localhost:3001",
      "/uploads": "http://localhost:3001",
    },
  },
  resolve: {
    alias: {
      "@/components": src("components"),
      "@/data": src("data"),
      "@/lib": src("lib"),
      "@/pages": src("pages"),
      "@/styles": src("styles"),
      "@/types": src("types"),
    },
  },
  test: {
    include: ["api/**/*.test.ts", "src/**/*.test.ts"],
    environment: "node",
  },
  css: {
    preprocessorOptions: {
      scss: { quietDeps: true },
    },
  },
});
