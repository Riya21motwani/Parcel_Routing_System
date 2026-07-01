/**
 * @description Protects against: incorrect insurance requirement evaluation at the €1000 threshold.
 */
const { InsuranceRule } = require("../../src/domain/rules/insurance.rule");

describe("InsuranceRule", () => {
  it("should require insurance for value greater than €1000", () => {
    const rule = new InsuranceRule();
    const result = rule.apply({ value: 1000.01 });

    expect(result).not.toBeNull();
    expect(result.departments).toEqual(["Insurance"]);
  });

  it("should not require insurance for value equal to €1000", () => {
    const rule = new InsuranceRule();
    expect(rule.apply({ value: 1000 })).toBeNull();
  });
});
