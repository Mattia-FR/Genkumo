import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import snappy from "snappy-prerender";
import snappyConfig from "./snappy.config.js";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), snappy(snappyConfig)],
});
