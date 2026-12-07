// src/config.js reads process.env once, when it is first imported.
// Setting the values here means every test gets the same, known config,
// and no real .env file or database is needed.
process.env.APP_SECRET = "test-secret";
process.env.API_URL = "http://localhost:3000";
process.env.MAX_UPLOAD_MB = "50";
