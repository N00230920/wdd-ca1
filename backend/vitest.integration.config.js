import { defineConfig } from "vitest/config";
import { TEST_ENV } from "./tests/integration/testEnv.js";

// Config for the integration tests only. Run with: npm run test:integration
// (npm test still runs just the unit tests, with vitest.config.js)
export default defineConfig({
  test: {
    include: ["tests/integration/**/*.test.js"],
    // Set before any app code is imported. src/config.js reads process.env
    // once on import, so the app picks up the test database and secret.
    env: TEST_ENV,
    // Runs once, before all test files: creates the test database and tables.
    globalSetup: ["./tests/integration/globalSetup.js"],
    // Runs at the start of every test file: clears the database between tests.
    setupFiles: ["./tests/integration/setup.js"],
    // All files share one database, so run them one at a time. Otherwise one
    // file could clear the tables while another file is still using them.
    fileParallelism: false,
    // bcrypt and real database queries are slower than unit tests
    testTimeout: 15000,
  },
});
