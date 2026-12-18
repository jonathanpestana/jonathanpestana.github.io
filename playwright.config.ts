import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "tests",
  workers: 1,
  timeout: 30000,
  use: { baseURL: "http://127.0.0.1:4292", locale: "pt-BR", channel: "chrome" },
  webServer: {
    command: "pnpm preview --host 127.0.0.1 --port 4292 --strictPort",
    url: "http://127.0.0.1:4292",
  },
});
