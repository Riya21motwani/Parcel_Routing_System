const { getLogger } = require("../logger");
const logger = getLogger("parcel_monitor");

class Monitor {
  constructor(options = {}) {
    this.threshold = Number(options.threshold || 0.8);
    this.window = Number(options.windowBatches || 10);
    this.history = [];
    this.overweightEvents = [];
  }

  recordBatch(departments) {
    if (!departments || departments.length === 0) {
      return { alert: false, department: null, share: 0.0 };
    }

    const counts = departments.reduce((acc, dept) => {
      acc[dept] = (acc[dept] || 0) + 1;
      return acc;
    }, {});

    const total = departments.length;
    const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
    const [department, count] = sorted[0];
    const share = count / total;

    this.history.push(counts);
    if (this.history.length > this.window) {
      this.history.shift();
    }

    if (share >= this.threshold) {
      const formattedShare = (share * 100).toFixed(2);
      logger.warn(`Routing anomaly detected: ${department} receives ${formattedShare}% of batch`);
      return { alert: true, department, share };
    }

    return { alert: false, department: null, share };
  }

  aggregateOverWindow() {
    return this.history.reduce((acc, counts) => {
      Object.entries(counts).forEach(([dept, count]) => {
        acc[dept] = (acc[dept] || 0) + count;
      });
      return acc;
    }, {});
  }

  recordOverweight(parcelId, weight, routedTo = null) {
    logger.warn("Overweight fallback: parcel=%s weight=%s routed_to=%s", parcelId, weight, routedTo);
    this.overweightEvents.push({ parcelId, weight, routedTo });
  }
}

module.exports = { Monitor };
