/**
 * @file cors.js
 * @description Provides CORS middleware configuration for allowed origins.
 */
const cors = require("cors");
const { ALLOWED_ORIGINS } = require("../config");

function corsMiddleware() {
  return cors({ origin: ALLOWED_ORIGINS });
}

module.exports = { corsMiddleware };
