import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The dev server forwards every /api request to Spring Boot,
// so the browser never makes a cross-origin call and you don't need CORS config.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      "/api": "http://localhost:8080",
    },
  },
});
