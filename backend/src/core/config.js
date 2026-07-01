/**
 * @file config.js
 * @description Central configuration for parcel routing thresholds, monitoring, and security.
 */
const WEIGHT_MAIL_MAX_KG = 1;
const WEIGHT_REGULAR_MAX_KG = 10;
const WEIGHT_HEAVY_MAX_KG = 9999;
const INSURANCE_VALUE_THRESHOLD_EUR = 1000;
const DEPARTMENT_SHARE_ANOMALY_THRESHOLD = 0.8;
const MIN_BATCH_SIZE_FOR_ANOMALY_CHECK = 5;
const MAX_UPLOAD_SIZE_BYTES = 5 * 1024 * 1024;
const RATE_LIMIT_WINDOW_MS = 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 100;
const UPLOAD_FIELD_NAME = "file";
const ALLOWED_ORIGINS = ["http://localhost:3000", "http://localhost:3001"];
const RULES_VERSION = "1.0";

const CONFIG = {
  insurance_threshold: INSURANCE_VALUE_THRESHOLD_EUR,
  weight_rules: [
    { max: WEIGHT_MAIL_MAX_KG, department: "Mail" },
    { max: WEIGHT_REGULAR_MAX_KG, department: "Regular" },
    { max: WEIGHT_HEAVY_MAX_KG, department: "Heavy" },
  ],
  allowed_origins: ALLOWED_ORIGINS,
  max_upload_size_bytes: MAX_UPLOAD_SIZE_BYTES,
  rate_limit_requests_per_minute: RATE_LIMIT_MAX_REQUESTS,
  rule_version: RULES_VERSION,
  monitoring: {
    anomaly_threshold: DEPARTMENT_SHARE_ANOMALY_THRESHOLD,
    window_batches: 10,
    min_batch_size: MIN_BATCH_SIZE_FOR_ANOMALY_CHECK,
  },
  upload_field_name: UPLOAD_FIELD_NAME,
};

module.exports = {
  CONFIG,
  WEIGHT_MAIL_MAX_KG,
  WEIGHT_REGULAR_MAX_KG,
  WEIGHT_HEAVY_MAX_KG,
  INSURANCE_VALUE_THRESHOLD_EUR,
  DEPARTMENT_SHARE_ANOMALY_THRESHOLD,
  MIN_BATCH_SIZE_FOR_ANOMALY_CHECK,
  MAX_UPLOAD_SIZE_BYTES,
  RATE_LIMIT_WINDOW_MS,
  RATE_LIMIT_MAX_REQUESTS,
  UPLOAD_FIELD_NAME,
  ALLOWED_ORIGINS,
};
