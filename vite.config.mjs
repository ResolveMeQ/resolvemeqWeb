import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  return {
    plugins: [react()],
    envPrefix: ["VITE_", "REACT_APP_"],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "src"),
      },
    },
    build: {
      outDir: "build",
      sourcemap: true,
    },
    server: {
      port: 3000,
      open: false,
    },
    define: {
      "process.env.REACT_APP_GOOGLE_SITE_VERIFICATION": JSON.stringify(
        env.REACT_APP_GOOGLE_SITE_VERIFICATION || env.VITE_GOOGLE_SITE_VERIFICATION || ""
      ),
    },
  };
});
