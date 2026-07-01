/**
 * @file rule.base.js
 * @description Defines the contract for parcel routing rules.
 */
class Rule {
  /**
   * @param {object} parcel - The parcel being routed.
   * @returns {object|null} The routing result or null when the rule does not apply.
   */
  apply(parcel) {
    throw new Error("Must implement apply(parcel) in subclass");
  }
}

module.exports = { Rule };
