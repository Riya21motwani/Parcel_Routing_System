/**
 * @file parcel.routes.js
 * @description Handles manual parcel routing and monitoring for single entries.
 */
const { v4: uuidv4 } = require("uuid");
const { routeParcel, logParcelReceipt } = require("../../services/routing.service");
const { createParcelRecord } = require("../../domain/models/parcel.model");
const { getLogger } = require("../../monitoring/logger");

const logger = getLogger("ParcelRoute");

function registerParcelRoutes(app, monitor) {
  app.post("/api/parcel", (req, res) => {
    const parcel = req.body;
    const decisionId = uuidv4();

    logParcelReceipt(decisionId, parcel);

    try {
      const routing = routeParcel({ ...parcel, decisionId });
      const routed = createParcelRecord({
        ...parcel,
        departments: routing.departments,
        rationale: routing.rationale,
        warnings: routing.warnings,
        decisionId,
        rulesVersion: require("../../core/config").CONFIG.rule_version,
      });

      const primaryDepartment = routed.departments[routed.departments.length - 1];
      monitor.recordBatch(primaryDepartment ? [primaryDepartment] : []);
      if (routed.warnings.includes("overweight_fallback")) {
        monitor.recordOverweight(decisionId, routed.weight, primaryDepartment);
      }

      logger.info(`Parcel ${decisionId} routed to: ${primaryDepartment} | insurance=${routed.requiresInsurance} | decisionId=${decisionId}`);
      res.json(routed);
    } catch (error) {
      logger.error(`Validation failed: parcel — ${error.message}`);
      res.status(400).json({ detail: "Invalid parcel data" });
    }
  });
}

module.exports = { registerParcelRoutes };
