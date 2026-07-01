const { RulesEngine } = require("./rules_engine");

function assignDepartments(weight, value, destinationCountry, options = {}) {
  const includeRationale = Boolean(options.includeRationale);
  const parcelId = options.parcelId;

  const parsedWeight = Number(weight);
  const parsedValue = Number(value);

  if (Number.isNaN(parsedWeight)) {
    throw new Error("weight must be a number");
  }
  if (Number.isNaN(parsedValue)) {
    throw new Error("value must be a number");
  }
  if (parsedWeight < 0) {
    throw new Error("weight must be non-negative");
  }
  if (parsedValue < 0) {
    throw new Error("value must be non-negative");
  }

  const engine = new RulesEngine();
  const { departments, rationale, warnings } = engine.route(parsedWeight, parsedValue, destinationCountry, parcelId);

  if (includeRationale) {
    return { departments, rationale, warnings };
  }
  return departments;
}

module.exports = { assignDepartments };
