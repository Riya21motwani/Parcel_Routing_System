/**
 * @file xml.parser.js
 * @description Safely parses container XML and routes each parcel in the batch.
 */
const { XMLParser } = require("fast-xml-parser");
const { getLogger } = require("../monitoring/logger");
const { routeParcel } = require("./routing.service");

const logger = getLogger("XmlParser");

function normalizeCountry(rawCountry) {
  if (!rawCountry || typeof rawCountry !== "string") {
    return null;
  }

  const trimmed = rawCountry.trim();
  if (!trimmed) {
    return null;
  }

  return trimmed;
}

function parseContainerXml(xmlText) {
  if (/<!DOCTYPE|<!ENTITY|\bSYSTEM\b/i.test(xmlText)) {
    logger.warn("XML parsing failed: rejected unsafe declaration");
    throw new Error("XML contains disallowed declarations");
  }

  const parser = new XMLParser({ ignoreAttributes: false, parseTagValue: false });
  const parsed = parser.parse(xmlText);
  const container = parsed?.Container;
  if (!container || !container.parcels) {
    logger.warn("XML parsing failed: container payload missing parcels");
    throw new Error("Invalid container XML");
  }

  let parcelsXml = container.parcels.Parcel;
  if (!Array.isArray(parcelsXml)) {
    parcelsXml = [parcelsXml];
  }

  const parcels = parcelsXml.map((item) => {
    const recipient = item.Receipient || {};
    const address = recipient.Address || {};
    const weight = Number(item.Weight);
    const value = Number(item.Value);
    const country = normalizeCountry(address.Country);

    const routing = routeParcel({ weight, value, country });

    return {
      name: recipient.Name || "Unknown recipient",
      address: {
        street: address.Street || null,
        houseNumber: address.HouseNumber || null,
        postalCode: address.PostalCode || null,
        city: address.City || null,
        country: country || null,
      },
      weight,
      value,
      departments: routing.departments,
      requiresInsurance: routing.departments.includes("Insurance"),
      processingPath: routing.departments.join(" → "),
      rationale: routing.rationale,
      warnings: routing.warnings,
      decisionId: null,
      rulesVersion: null,
    };
  });

  return {
    id: container.Id || null,
    shippingDate: container.ShippingDate || null,
    parcels,
  };
}

module.exports = { parseContainerXml };
