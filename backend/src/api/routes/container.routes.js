/**
 * @file container.routes.js
 * @description Handles the default container fetch endpoint.
 */
const path = require("path");
const fs = require("fs");
const { v4: uuidv4 } = require("uuid");
const { parseContainerXml } = require("../../services/xml.parser");
const { getLogger } = require("../../monitoring/logger");

const logger = getLogger("ContainerRoute");

function registerContainerRoutes(app) {
  app.get("/api/container", (req, res) => {
    const xmlPath = path.join(__dirname, "..", "..", "..", "data", "Container.xml");
    logger.info(`Container route: fetching default XML from ${xmlPath}`);

    try {
      const xmlText = fs.readFileSync(xmlPath, "utf8");
      const container = parseContainerXml(xmlText);
      container.parcels = container.parcels.map((parcel) => ({
        ...parcel,
        decisionId: uuidv4(),
      }));
      res.json(container);
    } catch (error) {
      logger.error(`XML parsing failed: ${error.message}`);
      res.status(500).json({ detail: "Failed to load container XML" });
    }
  });
}

module.exports = { registerContainerRoutes };
