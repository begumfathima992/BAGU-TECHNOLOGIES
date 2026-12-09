import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: { proxy: { "/api": "http://localhost:5000" } },
  build: {
    rollupOptions: {
      output: {
        // Long-lived vendor chunks: these rarely change, so browsers keep them cached between deploys.
        manualChunks: {
          react: ["react", "react-dom", "react-dom/client", "react-router-dom"],
          motion: ["framer-motion"]
        }
      }
    }
  }
});
