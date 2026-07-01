/**
 * @file insurance.rule.js
 * @description Applies an insurance rule independently of weight routing.
 */
const { Rule } = require("./rule.base");
const { CONFIG } = require("../../core/config");
const { getLogger } = require("../../monitoring/logger");

const logger = getLogger("InsuranceRule");

class InsuranceRule extends Rule {
  apply(parcel) {
    const value = Number(parcel.value);
    const threshold = CONFIG.insurance_threshold;
    const required = value > threshold;

    logger.info(`InsuranceRule applied: €${value} ${required ? ">" : "<="} €${threshold} → ${required ? "Insurance required" : "No insurance"}`);

    if (!required) {
      return null;
    }

    return {
      departments: ["Insurance"],
      rationale: `Value is €${value} — insurance approval required before dispatch.`,
      warnings: [],
    };
  }
}

module.exports = { InsuranceRule };
