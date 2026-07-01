/**
 * @file logger.js
 * @description Configures logging and returns module-specific loggers.
 */
const fs = require("fs");
const path = require("path");
const { createLogger, format, transports } = require("winston");

const logDirectory = path.join(__dirname, "..", "..", "logs");
if (!fs.existsSync(logDirectory)) {
  fs.mkdirSync(logDirectory, { recursive: true });
}

const baseLogger = createLogger({
  level: "info",
  format: format.combine(
    format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
    format.splat(),
    format.printf(({ timestamp, level, message }) => `${timestamp} ${level.toUpperCase()} [${message.module || "parcel_routing"}] ${message.text || message}`)
  ),
  transports: [
    new transports.Console(),
    new transports.File({ filename: path.join(logDirectory, "parcel_routing.log"), maxsize: 1024 * 1024, maxFiles: 3 }),
  ],
});

function getLogger(moduleName) {
  return {
    info(text) {
      baseLogger.info({ module: moduleName, text });
    },
    warn(text) {
      baseLogger.warn({ module: moduleName, text });
    },
    error(text) {
      baseLogger.error({ module: moduleName, text });
    },
  };
}

module.exports = { getLogger };
