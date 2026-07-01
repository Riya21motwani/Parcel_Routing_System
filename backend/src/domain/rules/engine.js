/**
 * @file engine.js
 * @description Runs an injected set of routing rules against a parcel.
 */
class RulesEngine {
  /**
   * @param {Array<object>} rules - Rule instances that implement apply(parcel).
   */
  constructor(rules = []) {
    this.rules = rules;
  }

  /**
   * @param {object} parcel - Parcel data to evaluate.
   * @returns {object} Routing result with departments, rationale, and warnings.
   */
  route(parcel) {
    const departments = [];
    const rationaleParts = [];
    const warnings = [];

    for (const rule of this.rules) {
      const result = rule.apply(parcel);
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

module.exports = { RulesEngine };
