// The environment the app runs with during integration tests.
// The defaults match the MySQL container in compose.yml. CI can override
// them with TEST_DB_* variables.
export const TEST_ENV = {
  NODE_ENV: "test",
  DB_HOST: process.env.TEST_DB_HOST || "127.0.0.1",
  DB_PORT: process.env.TEST_DB_PORT || "3306",
  // root, because app_user in compose.yml can only use app_db, and the
  // tests need to create their own database.
  DB_USER: process.env.TEST_DB_USER || "root",
  DB_PASSWORD: process.env.TEST_DB_PASSWORD || "drop",
  // A separate database, so tests never touch your development data
  DB_NAME: "app_test",
  APP_SECRET: "integration-test-secret",
  API_URL: "http://localhost:3000",
  STORAGE_DRIVER: "local",
  // Uploaded files go here, and are deleted after the run.
  // Don't start the name with a dot: res.sendFile() refuses paths with
  // dot-folders in them and answers 404.
  UPLOAD_DIR: "./tests/integration/uploads",
  MAX_UPLOAD_MB: "1",
  // Integration tests create many users and login attempts.
  // Keep auth rate limits disabled at the suite's test scale.
  LOGIN_RATE_LIMIT: "1000",
  REGISTER_RATE_LIMIT: "1000",
};
