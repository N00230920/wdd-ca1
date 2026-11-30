import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    // Only unit tests here. The Playwright tests in ../e2e run separately.
    include: ["tests/unit/**/*.test.js"],
    // Runs before each test file, before the app's code is imported.
    setupFiles: ["./tests/setup.js"],
  },
});
