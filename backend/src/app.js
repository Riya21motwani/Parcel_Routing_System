/**
 * @file app.js
 * @description Configures the Express application, routing, middleware, and monitoring.
 */
const express = require("express");
const { registerContainerRoutes } = require("./api/routes/container.routes");
const { registerUploadRoutes } = require("./api/routes/upload.routes");
const { registerParcelRoutes } = require("./api/routes/parcel.routes");
const { Monitor } = require("./monitoring/monitor");
const { corsMiddleware } = require("./core/middleware/cors");
const { rateLimiter } = require("./core/middleware/rateLimiter");
const { errorHandler } = require("./core/middleware/errorHandler");

const app = express();
const monitor = new Monitor();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(corsMiddleware());
app.use(rateLimiter);

registerContainerRoutes(app);
registerUploadRoutes(app, monitor);
registerParcelRoutes(app, monitor);

app.use(errorHandler);

module.exports = { app };
