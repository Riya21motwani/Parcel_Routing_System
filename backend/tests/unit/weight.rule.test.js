/**
 * @description Protects against: incorrect weight bucket assignment when business thresholds change.
 */
const { WeightRule } = require("../../src/domain/rules/weight.rule");

describe("WeightRule", () => {
  it("should route 1kg to Mail and 10kg to Regular", () => {
    const rule = new WeightRule();
    const mail = rule.apply({ weight: 1, decisionId: "test-1" });
    const regular = rule.apply({ weight: 10, decisionId: "test-2" });

    expect(mail.departments).toEqual(["Mail"]);
    expect(regular.departments).toEqual(["Regular"]);
  });

  it("should route overweight parcels to Heavy with warning", () => {
    const rule = new WeightRule();
    const result = rule.apply({ weight: 20000, decisionId: "test-overweight" });

    expect(result.departments).toEqual(["Heavy"]);
    expect(result.warnings).toContain("overweight_fallback");
  });
});
