import path from "path";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      "@tabler/icons-react": "@tabler/icons-react/dist/esm/icons/index.mjs",
    },
  },
  build: {
    outDir: "dist",
    rollupOptions: {
      onwarn: () => {},
    },
  },
  esbuild: {
    logOverride: { "this-is-undefined-in-esm": "silent" },
    loader: "tsx",
    include: /\.(ts|tsx|js|jsx)$/,
  },
});

