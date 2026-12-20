import { defineConfig } from "vite";
export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (
            id.includes("/node_modules/three/") ||
            id.includes("/node_modules/.pnpm/three@")
          )
            return id.includes("examples/jsm") ? "gltf" : "three";
        },
      },
    },
  },
  server: { host: "127.0.0.1", port: 5182, strictPort: true },
});
