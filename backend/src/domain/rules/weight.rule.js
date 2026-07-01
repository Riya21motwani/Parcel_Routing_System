/**
 * @file weight.rule.js
 * @description Routes parcels by weight into Mail, Regular, or Heavy departments.
 */
const { Rule } = require("./rule.base");
const { CONFIG } = require("../../core/config");
const { getLogger } = require("../../monitoring/logger");

const logger = getLogger("WeightRule");

class WeightRule extends Rule {
  apply(parcel) {
    const weight = Number(parcel.weight);
    const weightRules = CONFIG.weight_rules;

    for (const bucket of weightRules) {
      if (weight <= bucket.max) {
        const department = bucket.department;
        logger.info(`WeightRule applied: ${weight}kg → ${department}`);
        return {
          departments: [department],
          rationale: `Weight is ${weight}kg — routed to ${department} Department.`,
          warnings: [],
        };
      }
    }

    const fallback = weightRules[weightRules.length - 1];
    const department = fallback.department;
    logger.warn(`Overweight fallback triggered: id=${parcel.decisionId} weight=${weight}kg → routed to Heavy (last configured bucket)`);
    return {
      departments: [department],
      rationale: `Weight is ${weight}kg — routed to ${department} Department.`,
      warnings: ["overweight_fallback"],
    };
  }
}

module.exports = { WeightRule };
