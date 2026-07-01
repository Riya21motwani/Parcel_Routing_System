class RoutingResult {
  constructor(departments, rationale, warnings = []) {
    this.departments = departments;
    this.rationale = rationale;
    this.warnings = warnings;
  }
}

module.exports = { RoutingResult };
