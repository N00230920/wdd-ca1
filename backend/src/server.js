// Starts the API. The app itself is defined in app.js, which never calls
// listen(). Tests import app.js instead of this file, so they can send
// requests to the app without starting a server on a port.
import app from "./app.js";
import config from "./config.js";
import { logger } from "./logger.js";

app.listen(config.PORT, "0.0.0.0", () => {
  logger.info(`Listening on http://0.0.0.0:${config.PORT}`);
  logger.info(
    `Storing uploaded files ${config.STORAGE_DRIVER === "s3" ? "in S3" : "in backend/uploads"}`
  );
});
