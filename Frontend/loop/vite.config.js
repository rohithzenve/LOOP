import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tail from "tailwindcss";

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: "serve",
  },
  plugins: [react(), tail()],
});
