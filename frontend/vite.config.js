import path from "node:path";
import process from "node:process";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// The end-to-end tests set API_URL, so that Vite sends requests to the test
// copy of the backend instead.
const apiUrl = process.env.API_URL ?? "http://localhost:8000";

export default defineConfig({
  build: {
    outDir: "../backend/dist",
    emptyOutDir: true,
  },
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      // "@/" means the src folder, so imports don't need long relative paths.
      // jsconfig.json has the same setting, so your editor understands it too.
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
  server: {
    proxy: {
      "/api": apiUrl,
      // The local storage driver returns relative /uploads links, so these have
      // to reach the backend too. Without this, Vite answers with index.html and
      // clicking an attachment appears to do nothing.
      "/uploads": apiUrl,
    },
  },
});
