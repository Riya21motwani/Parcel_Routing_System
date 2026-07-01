/**
 * @file monitor.js
 * @description Detects batch routing anomalies and logs meaningful events.
 */
const { getLogger } = require("./logger");
const { CONFIG } = require("../core/config");

const logger = getLogger("Monitor");

class Monitor {
  constructor(options = {}) {
    this.threshold = Number(options.threshold || CONFIG.monitoring.anomaly_threshold);
    this.window = Number(options.windowBatches || CONFIG.monitoring.window_batches);
    this.minBatchSize = Number(options.minBatchSize || CONFIG.monitoring.min_batch_size);
    this.history = [];
    this.overweightEvents = [];
  }

  /**
   * @param {Array<string>} departments - Primary department for each parcel in the batch.
   * @returns {object} Alert metadata when an anomaly is detected.
   */
  recordBatch(departments) {
    if (!Array.isArray(departments)) {
      return { alert: false, department: null, share: 0.0 };
    }

    const total = departments.length;
    if (total < this.minBatchSize) {
      logger.info(`Batch size=${total} below minimum=${this.minBatchSize} — skipping anomaly check`);
      return { alert: false, department: null, share: 0.0 };
    }

    const counts = departments.reduce((acc, department) => {
      acc[department] = (acc[department] || 0) + 1;
      return acc;
    }, {});

    const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
    const [department, count] = sorted[0];
    const share = count / total;

    this.history.push(counts);
    if (this.history.length > this.window) {
      this.history.shift();
    }

    if (share >= this.threshold) {
      logger.warn(`Routing anomaly detected: ${department} receives ${(share * 100).toFixed(2)}% of batch (threshold: ${(this.threshold * 100).toFixed(2)}%)`);
      return { alert: true, department, share };
    }

    return { alert: false, department: null, share };
  }

  aggregateOverWindow() {
    return this.history.reduce((acc, counts) => {
      Object.entries(counts).forEach(([department, count]) => {
        acc[department] = (acc[department] || 0) + count;
      });
      return acc;
    }, {});
  }

  recordOverweight(parcelId, weight, routedTo = null) {
    logger.warn(`Overweight fallback triggered: id=${parcelId} weight=${weight}kg → routed to ${routedTo || "Heavy"} (last configured bucket)`);
    this.overweightEvents.push({ parcelId, weight, routedTo });
  }
}

module.exports = { Monitor };
