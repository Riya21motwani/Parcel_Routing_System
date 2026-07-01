const { XMLParser } = require("fast-xml-parser");
const { getLogger } = require("../logger");
const { assignDepartments } = require("../domain/rules");

const logger = getLogger("parcel_xml");

const NAME_TO_ISO = {
  netherlands: "NL",
  germany: "DE",
  france: "FR",
  india: "IN",
};

const ISO_TO_NAME = Object.fromEntries(Object.entries(NAME_TO_ISO).map(([key, value]) => [value, key.charAt(0).toUpperCase() + key.slice(1)]));

function normalizeCountry(rawCountry) {
  if (!rawCountry) return { iso: null, display: null };
  const trimmed = rawCountry.trim();
  const lower = trimmed.toLowerCase();
  if (NAME_TO_ISO[lower]) {
    return { iso: NAME_TO_ISO[lower], display: lower.charAt(0).toUpperCase() + lower.slice(1) };
  }
  const iso = trimmed.toUpperCase();
  return { iso, display: ISO_TO_NAME[iso] || iso };
}

function routeParcel(weight, value, countryIso) {
  const result = assignDepartments(weight, value, countryIso, { includeRationale: true });
  return {
    departments: result.departments,
    rationale: result.rationale,
    warnings: result.warnings || [],
  };
}

function parseContainerXml(xmlText) {
  if (/<!DOCTYPE|<!ENTITY|\bSYSTEM\b/i.test(xmlText)) {
    logger.warn("Rejected XML containing unsafe declarations");
    throw new Error("XML contains disallowed DOCTYPE/ENTITY declarations");
  }

  const parser = new XMLParser({ ignoreAttributes: false, parseTagValue: false });
  const data = parser.parse(xmlText);
  const container = data.Container;
  let parcelsXml = container.parcels.Parcel;
  if (!Array.isArray(parcelsXml)) parcelsXml = [parcelsXml];

  const parcels = parcelsXml.map((item) => {
    const recipient = item.Receipient;
    const address = recipient.Address || {};
    const weight = Number(item.Weight);
    const value = Number(item.Value || 0);
    const rawCountry = typeof address.Country === "string" ? address.Country : null;
    const { iso: countryIso, display: displayCountry } = normalizeCountry(rawCountry);
    const { departments, rationale, warnings } = routeParcel(weight, value, countryIso);

    return {
      name: recipient.Name,
      address: {
        street: address.Street || null,
        houseNumber: address.HouseNumber || null,
        postalCode: address.PostalCode || null,
        city: address.City || null,
        country: displayCountry,
        country_iso: countryIso,
      },
      weight,
      value,
      departments,
      requiresInsurance: Boolean(departments && departments[0] === "Insurance"),
      processingPath: departments.join(" → "),
      decisionId: null,
      rulesVersion: null,
      warnings,
      rationale,
    };
  });

  return {
    id: container.Id,
    shippingDate: container.ShippingDate,
    parcels,
  };
}

module.exports = { parseContainerXml };
