import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: false,
  },
  build: {
    outDir: "dist",
    target: "es2020",
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        manualChunks: {
          // Split the animation runtime into its own chunk so the initial
          // paint (loader + hero) ships as little JS as possible.
          motion: ["framer-motion"],
          smooth: ["lenis"],
        },
      },
    },
  },
});
