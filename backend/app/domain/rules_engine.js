const { CONFIG } = require("../core/config");

class Rule {
  apply(weight, value, destinationCountry, parcelId = null) {
    throw new Error("Must implement apply in subclass");
  }
}

class InsuranceRule extends Rule {
  apply(weight, value, destinationCountry, parcelId = null) {
    const threshold = CONFIG.insurance_threshold || 1000;
    if (value > threshold) {
      return {
        departments: ["Insurance"],
        rationale: `Value exceeds €${threshold} — Insurance approval required before dispatch.`,
        warnings: [],
      };
    }
    return null;
  }
}

class WeightRule extends Rule {
  apply(weight, value, destinationCountry, parcelId = null) {
    const weightRules = CONFIG.weight_rules || [];
    for (const bucket of weightRules) {
      if (weight <= bucket.max) {
        const department = bucket.department || "Unknown";
        return {
          departments: [department],
          rationale: `Weight is ${weight}kg — routed to ${department} Department.`,
          warnings: [],
        };
      }
    }

    if (weightRules.length) {
      const fallback = weightRules[weightRules.length - 1];
      const department = fallback.department || "Unknown";
      return {
        departments: [department],
        rationale: `Weight is ${weight}kg — routed to ${department} Department.`,
        warnings: ["overweight_fallback"],
      };
    }

    return {
      departments: [],
      rationale: `Weight is ${weight}kg — routed to Unknown Department.`,
      warnings: [],
    };
  }
}

class RulesEngine {
  constructor(rules = null) {
    this.rules = rules || [new InsuranceRule(), new WeightRule()];
  }

  route(weight, value, destinationCountry, parcelId = null) {
    const departments = [];
    const rationaleParts = [];
    const warnings = [];

    for (const rule of this.rules) {
      const result = rule.apply(weight, value, destinationCountry, parcelId);
      if (!result) continue;
      departments.push(...result.departments);
      if (result.rationale) {
        rationaleParts.push(result.rationale);
      }
      warnings.push(...(result.warnings || []));
    }

    return {
      departments,
      rationale: rationaleParts.join(" "),
      warnings,
    };
  }
}

module.exports = { Rule, InsuranceRule, WeightRule, RulesEngine };
