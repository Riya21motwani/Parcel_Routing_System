/**
 * @file upload.routes.js
 * @description Handles XML batch upload and monitors batch routing.
 */
const multer = require("multer");
const { parseContainerXml } = require("../../services/xml.parser");
const { getLogger } = require("../../monitoring/logger");
const { CONFIG } = require("../../core/config");

const logger = getLogger("UploadRoute");
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: CONFIG.max_upload_size_bytes } });

function registerUploadRoutes(app, monitor) {
  app.post("/api/upload", upload.single(CONFIG.upload_field_name), (req, res) => {
    const file = req.file;
    if (!file) {
      logger.error("Validation failed: file — missing upload");
      return res.status(400).json({ detail: "No file uploaded" });
    }

    logger.info(`XML upload received: filename=${file.originalname} size=${file.size} bytes parcels=unknown`);

    let xmlText;
    try {
      xmlText = file.buffer.toString("utf8");
    } catch (error) {
      logger.error(`Validation failed: file — ${error.message}`);
      return res.status(400).json({ detail: "Uploaded file must be valid text/XML" });
    }

    try {
      const container = parseContainerXml(xmlText);
      const parcelCount = container.parcels.length;
      logger.info(`XML upload received: filename=${file.originalname} size=${file.size} bytes parcels=${parcelCount}`);

      container.parcels = container.parcels.map((parcel) => ({
        ...parcel,
        decisionId: require("uuid").v4(),
        rulesVersion: CONFIG.rule_version,
      }));

      const batchDepartments = container.parcels.map((parcel) => parcel.departments[parcel.departments.length - 1]);
      const alert = monitor.recordBatch(batchDepartments);
      if (alert.alert) {
        container.monitoring = {
          alert: true,
          department: alert.department,
          share: alert.share,
        };
      }

      const counts = container.parcels.reduce(
        (acc, parcel) => {
          const dept = parcel.departments[parcel.departments.length - 1] || "Unknown";
          acc[dept] = (acc[dept] || 0) + 1;
          return acc;
        },
        {}
      );

      logger.info(`Batch routing complete: ${parcelCount} parcels | Mail=${counts.Mail || 0} Regular=${counts.Regular || 0} Heavy=${counts.Heavy || 0}`);
      res.json(container);
    } catch (error) {
      logger.error(`XML parsing failed: ${error.message}`);
      res.status(400).json({ detail: "Invalid XML format" });
    }
  });
}

module.exports = { registerUploadRoutes };
