// src/config.js reads process.env once, when it is first imported.
// Setting the values here means every test gets the same, known config,
// and no real .env file or database is needed.
process.env.APP_SECRET = "test-secret";
process.env.API_URL = "http://localhost:3000";
process.env.MAX_UPLOAD_MB = "50";
// The tests use a database of their own, so that they never change your files.
process.env.DB_NAME = "files_test";

// The tests save a lot of files, so they would hit the normal rate limit.
process.env.FILES_RATE_LIMIT = "1000";
process.env.LOGIN_RATE_LIMIT = "1000";
process.env.REGISTER_RATE_LIMIT = "1000";
