const fs = require("fs");
const path = require("path");
const { createLogger, format, transports } = require("winston");

function setupLogging() {
  const projectRoot = path.resolve(__dirname, "..");
  const logsDir = path.join(projectRoot, "logs");
  if (!fs.existsSync(logsDir)) {
    fs.mkdirSync(logsDir, { recursive: true });
  }

  const logger = createLogger({
    level: "info",
    format: format.combine(
      format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
      format.splat(),
      format.printf(({ timestamp, level, message }) => `${timestamp} ${level.toUpperCase()} [parcel_routing] ${message}`)
    ),
    transports: [
      new transports.Console(),
      new transports.File({ filename: path.join(logsDir, "parcel_routing.log"), maxsize: 1024 * 1024, maxFiles: 3 }),
    ],
  });

  global.__parcelRoutingLogger = logger;
}

function getLogger(name) {
  if (!global.__parcelRoutingLogger) {
    setupLogging();
  }
  return global.__parcelRoutingLogger;
}

module.exports = { setupLogging, getLogger };
