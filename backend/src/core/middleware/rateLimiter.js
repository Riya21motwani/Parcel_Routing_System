/**
 * @file rateLimiter.js
 * @description Applies simple IP rate limiting per minute.
 */
const { CONFIG, RATE_LIMIT_WINDOW_MS } = require("../config");
const { getLogger } = require("../../monitoring/logger");

const logger = getLogger("RateLimiter");
const rateLimitStore = new Map();

function rateLimiter(req, res, next) {
  const clientIp = req.ip || req.headers["x-forwarded-for"]?.split(",")[0]?.trim() || req.socket.remoteAddress || "unknown";
  const currentTime = Date.now();
  const windowStart = currentTime - RATE_LIMIT_WINDOW_MS;
  const timestamps = rateLimitStore.get(clientIp) || [];
  const recentTimestamps = timestamps.filter((timestamp) => timestamp > windowStart);

  if (recentTimestamps.length >= CONFIG.rate_limit_requests_per_minute) {
    logger.warn(`Rate limit exceeded for ${clientIp}`);
    return res.status(429).json({ detail: "Too many requests" });
  }

  recentTimestamps.push(currentTime);
  rateLimitStore.set(clientIp, recentTimestamps);
  next();
}

module.exports = { rateLimiter };
