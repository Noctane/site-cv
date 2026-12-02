import { defineConfig } from "vitest/config";

export default defineConfig({
  test: { globalSetup: "./tests/preparation.ts", testTimeout: 120_000, hookTimeout: 120_000 },
});
