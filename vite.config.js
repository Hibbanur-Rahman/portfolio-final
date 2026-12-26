import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";
import tailwindcss from "@tailwindcss/vite";
import githubActivity from "./api/github-activity.mjs";
import contact from "./api/contact.mjs";

function portfolioApi(token) {
  function register(server) {
    server.middlewares.use((request, response, next) => {
      const pathname = request.url?.split("?")[0];
      if (pathname === "/api/contact") return contact(request, response);
      if (pathname === "/api/github-activity") return githubActivity(request, response, token);
      return next();
    });
  }

  return { name: "portfolio-api", configureServer: register, configurePreviewServer: register };
}

export default defineConfig(({ isPreview, mode }) => ({
  appType: isPreview ? "mpa" : "spa",
  plugins: [react(), tailwindcss(), portfolioApi(loadEnv(mode, ".", "GITHUB_TOKEN").GITHUB_TOKEN)],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  build: {
    rollupOptions: {
      output: {
        assetFileNames: ({ names }) =>
          names.includes("Resume.pdf") ? "assets/Resume.pdf" : "assets/[name]-[hash][extname]",
      },
    },
  },
  assetsInclude: ["**/*.zip"]
}));
