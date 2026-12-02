import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";
import tailwindcss from "@tailwindcss/vite";
import githubActivity from "./api/github-activity.mjs";

function githubActivityApi(token) {
  function register(server) {
    server.middlewares.use((request, response, next) => {
      if (request.url?.split("?")[0] !== "/api/github-activity") return next();
      return githubActivity(request, response, token);
    });
  }

  return { name: "github-activity-api", configureServer: register, configurePreviewServer: register };
}

export default defineConfig(({ isPreview, mode }) => ({
  appType: isPreview ? "mpa" : "spa",
  plugins: [react(), tailwindcss(), githubActivityApi(loadEnv(mode, ".", "GITHUB_TOKEN").GITHUB_TOKEN)],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  assetsInclude: ["**/*.zip"]
}));
