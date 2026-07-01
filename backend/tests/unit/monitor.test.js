/**
 * @description Protects against: false anomaly warnings being logged for manual single parcel entries where batch size is always 1.
 */
const { Monitor } = require("../../src/monitoring/monitor");

describe("Monitor", () => {
  it("should skip anomaly check when batch size is below minimum", () => {
    const monitor = new Monitor({ minBatchSize: 5, threshold: 0.8, windowBatches: 10 });
    const result = monitor.recordBatch(["Mail"]);

    expect(result.alert).toBe(false);
    expect(result.department).toBeNull();
    expect(result.share).toBe(0.0);
  });
});
