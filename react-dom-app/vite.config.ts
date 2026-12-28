import { defineConfig } from "vite";

export default defineConfig({
  server: { fs: { allow: [".."] } },
  resolve: {
    dedupe: ["react", "react-dom"],
  },
});
