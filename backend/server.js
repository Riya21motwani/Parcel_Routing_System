/**
 * @file server.js
 * @description Application entrypoint for the parcel routing backend.
 */
const { app } = require("./src/app");
const { getLogger } = require("./src/monitoring/logger");

const PORT = process.env.PORT || 8000;
const logger = getLogger("Server");

app.listen(PORT, () => {
  logger.info(`Server started on port ${PORT}`);
});
