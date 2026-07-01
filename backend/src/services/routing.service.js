/**
 * @file routing.service.js
 * @description Validates parcel input and routes parcels through configured rules.
 */
const { RulesEngine } = require("../domain/rules/engine");
const { InsuranceRule } = require("../domain/rules/insurance.rule");
const { WeightRule } = require("../domain/rules/weight.rule");
const { getLogger } = require("../monitoring/logger");

const logger = getLogger("RoutingService");

function buildRoutingEngine() {
  return new RulesEngine([new InsuranceRule(), new WeightRule()]);
}

function validateParcel(parcel) {
  if (!parcel || typeof parcel !== "object") {
    throw new Error("Parcel payload is required");
  }

  const weight = Number(parcel.weight);
  const value = Number(parcel.value);

  if (Number.isNaN(weight) || weight < 0) {
    throw new Error("weight must be a non-negative number");
  }

  if (Number.isNaN(value) || value < 0) {
    throw new Error("value must be a non-negative number");
  }

  return { weight, value, country: parcel.country || null };
}

function routeParcel(parcel) {
  const validated = validateParcel(parcel);
  const engine = buildRoutingEngine();
  const routingResult = engine.route({
    ...parcel,
    weight: validated.weight,
    value: validated.value,
    country: validated.country,
  });
  return routingResult;
}

function logParcelReceipt(decisionId, parcel) {
  logger.info(`Parcel received: id=${decisionId} weight=${parcel.weight}kg value=€${parcel.value} country=${parcel.country}`);
}

module.exports = { routeParcel, validateParcel, logParcelReceipt };
