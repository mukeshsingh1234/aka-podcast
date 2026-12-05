import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages serves the site from /aka-podcast/
export default defineConfig(({ command, isPreview }) => ({
  base: command === "build" || isPreview ? "/aka-podcast/" : "/",
  plugins: [react()],
}));
