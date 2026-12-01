// Starts the API. The app itself is defined in app.js, which never calls
// listen(). Tests import app.js instead of this file, so they can send
// requests to the app without starting a server on a port.
import app from "./app.js";
import config from "./config.js";

app.listen(config.PORT, () => {
  console.log(`API listening on ${config.PORT}`);
});
