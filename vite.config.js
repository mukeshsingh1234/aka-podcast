import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages project site: https://<user>.github.io/aka-podcast/
export default defineConfig({
  base: "/aka-podcast/",
  plugins: [react()],
});
