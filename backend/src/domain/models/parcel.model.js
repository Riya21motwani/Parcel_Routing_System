/**
 * @file parcel.model.js
 * @description Builds parcel response objects after routing and validation.
 */
function createParcelRecord({ name, address, country, weight, value, departments, rationale, warnings, decisionId, rulesVersion }) {
  const normalizedDepartments = Array.isArray(departments) ? departments : [];
  const requiresInsurance = normalizedDepartments.includes("Insurance");

  const resolvedCountry = address?.country || country || null;

  return {
    name: name || "Manual parcel",
    country: resolvedCountry,
    address: {
      street: address?.street || null,
      houseNumber: address?.houseNumber || null,
      postalCode: address?.postalCode || null,
      city: address?.city || null,
      country: resolvedCountry,
    },
    weight: Number(weight),
    value: Number(value),
    departments: normalizedDepartments,
    requiresInsurance,
    processingPath: normalizedDepartments.join(" → "),
    rationale: rationale || null,
    warnings: Array.isArray(warnings) ? warnings : [],
    decisionId,
    rulesVersion,
  };
}

module.exports = { createParcelRecord };
