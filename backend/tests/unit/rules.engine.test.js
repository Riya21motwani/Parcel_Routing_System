/**
 * @description Protects against: RulesEngine breaking when a new rule is added.
 * Proves a new Rule subclass works without changing RulesEngine.
 */
const { RulesEngine } = require("../../src/domain/rules/engine");
const { Rule } = require("../../src/domain/rules/rule.base");

class TestRule extends Rule {
  apply(parcel) {
    if (parcel.isFragile) {
      return {
        departments: ["Fragile"],
        rationale: "Fragile item requires special handling.",
        warnings: [],
      };
    }
    return null;
  }
}

describe("RulesEngine", () => {
  it("should apply a new rule class without modifying RulesEngine", () => {
    const engine = new RulesEngine([new TestRule()]);
    const result = engine.route({ isFragile: true, weight: 1, value: 10 });

    expect(result.departments).toEqual(["Fragile"]);
    expect(result.rationale).toContain("Fragile item requires special handling");
  });
});
