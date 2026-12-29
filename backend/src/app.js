import express from "express";
import helmet from "helmet";
import cors from "cors";
import config from "./config.js";
import { pool } from "./db.js";
import authRoutes from "./routes/auth.routes.js";
import storageRoutes from "./routes/storage.routes.js";
import filesRoutes from "./routes/files.routes.js";
import {
  unknownEndpoint,
  errorHandler,
} from "./middleware/error.middleware.js";
import { pinoHttp } from "pino-http";
import { logger } from "./logger.js";

const app = express();

// How many proxies sit in front of the app. Express uses this to find the
// client's IP address in the X-Forwarded-For header.
app.set("trust proxy", Number(process.env.TRUST_PROXY) || 0);

// Logs one line for every request, once its response has been sent
app.use(
  pinoHttp({
    autoLogging: { ignore: (req) => req.url === "/health" },
    logger,
    customLogLevel: (req, res, err) => {
      if (err || res.statusCode >= 500) return "error";
      if (res.statusCode >= 400) return "warn";
      return "info";
    },
    customSuccessMessage: (req, res) =>
      `${req.method} ${req.url.split("?")[0]} ${res.statusCode}`,
    customErrorMessage: (req, res) =>
      `${req.method} ${req.url.split("?")[0]} ${res.statusCode}`,
    serializers: {
      req: (req) => ({ method: req.method, path: req.url.split("?")[0] }),
      res: (res) => ({ status_code: res.statusCode }),
    },
  }),
);

// Security middleware
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        // Let the page show images from S3 (thumbnails and avatars use presigned S3 URLs)
        "img-src": ["'self'", "data:", "https://*.amazonaws.com"],
        // Don't force https, so you can still test the app over http, e.g. http://<server-ip>:3000
        "upgrade-insecure-requests": null,
      },
    },
  }),
);

// Only allow the frontend to call the API from a browser
app.use(cors({ origin: config.CORS_ORIGIN }));

// Parse JSON request bodies into req.body
app.use(express.json());

// Health check. Also checks that the API can reach the database.
app.get("/health", async (_req, res) => {
  await pool.query("SELECT 1");
  res.json({ status: "ok" });
});

app.use("/api/auth", authRoutes);
app.use("/api/storage", storageRoutes);
app.use("/api/files", filesRoutes);

// The production image includes the Vite build; keep API routes ahead of the SPA fallback.
if (config.NODE_ENV === "production" || process.env.SERVE_FRONTEND === "true") {
  app.use(express.static("dist"));
  app.get("/{*splat}", (req, res, next) => {
    if (req.path === "/api" || req.path.startsWith("/api/")) {
      return next();
    }
    res.sendFile("index.html", { root: "dist" });
  });
}

// Important that this is at the end so that it only handles requests that did not match previous routes
app.use(unknownEndpoint);
// Important that this is at the end so that it handles errors from all routes
app.use(errorHandler);

// Exported without calling listen(). server.js starts it, and the tests
// import it directly (see tests/integration/helpers.js).
export default app;
