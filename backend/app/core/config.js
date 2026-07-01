const WEIGHT_MAIL_MAX_KG = 1;
const WEIGHT_REGULAR_MAX_KG = 10;
const WEIGHT_HEAVY_MAX_KG = 9999;
const INSURANCE_VALUE_THRESHOLD_EUR = 1000;
const MAX_UPLOAD_SIZE_BYTES = 5 * 1024 * 1024;
const RATE_LIMIT_REQUESTS_PER_MINUTE = 60;
const ALLOWED_ORIGINS = ["http://localhost:3000", "http://localhost:3001"];
const RULES_VERSION = "1.0";

const WEIGHT_RULES = [
  { max: WEIGHT_MAIL_MAX_KG, department: "Mail" },
  { max: WEIGHT_REGULAR_MAX_KG, department: "Regular" },
  { max: WEIGHT_HEAVY_MAX_KG, department: "Heavy" },
];

const CONFIG = {
  insurance_threshold: INSURANCE_VALUE_THRESHOLD_EUR,
  weight_rules: WEIGHT_RULES,
  allowed_origins: ALLOWED_ORIGINS,
  max_upload_size_bytes: MAX_UPLOAD_SIZE_BYTES,
  rate_limit_requests_per_minute: RATE_LIMIT_REQUESTS_PER_MINUTE,
  rules_version: RULES_VERSION,
  monitoring: {
    anomaly_threshold: 0.8,
    window_batches: 10,
  },
};

module.exports = {
  CONFIG,
  ALLOWED_ORIGINS,
};
