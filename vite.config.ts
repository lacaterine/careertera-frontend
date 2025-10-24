// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import * as path from "path";
import { fileURLToPath } from "url";

// ESM-compatible __dirname resolution
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
      "@components": path.resolve(__dirname, "src/components"),
      "@features": path.resolve(__dirname, "src/features"),
    },
  },
  server: {
    host: true,
    port: 5173,
    proxy: {
      // 🔁 DEV proxy only: rewrites /api to backend server
      "/api": {
        target: 'http://192.168.110.147:5000',
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
