import { ipKeyGenerator, rateLimit } from "express-rate-limit";

// Limits how many files one authenticated user can upload in a minute.
export const fileRateLimit = rateLimit({
  windowMs: 60 * 1000,
  limit: Number(process.env.FILES_RATE_LIMIT) || 5,
  message: { error: "Too many files. Please try again later." },
  keyGenerator: (req) =>
    req.user?.id ? `user:${req.user.id}` : ipKeyGenerator(req),
  // Tells the client how many requests it has left, in the RateLimit headers
  standardHeaders: "draft-8",
  legacyHeaders: false,
});

export const loginRateLimit = rateLimit({
  windowMs: 60 * 1000,
  limit: Number(process.env.LOGIN_RATE_LIMIT) || 5,
  message: { error: "Too many login attempts. Please try again later." },
  standardHeaders: "draft-8",
  legacyHeaders: false,
});

export const registerRateLimit = rateLimit({
  windowMs: 60 * 1000,
  limit: Number(process.env.REGISTER_RATE_LIMIT) || 5,
  message: { error: "Too many registration attempts. Please try again later." },
  standardHeaders: "draft-8",
  legacyHeaders: false,
});