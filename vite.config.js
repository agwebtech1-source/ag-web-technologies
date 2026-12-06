import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import legacy from "@vitejs/plugin-legacy";

export default defineConfig({
  plugins: [
    react(),
    legacy({
      targets: ["defaults", "iOS >= 12", "Safari >= 12"],
      modernTargets: [
        "edge>=79",
        "firefox>=67",
        "chrome>=64",
        "safari>=12",
        "chromeAndroid>=64",
        "iOS>=12",
      ],
      modernPolyfills: true,
      renderLegacyChunks: true,
    }),
  ],
  build: {
    cssTarget: "safari12",
  },
});
