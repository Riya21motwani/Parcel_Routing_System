/**
 * @file parcel.api.test.js
 * @description Validates the manual parcel routing API endpoint.
 */
const request = require("supertest");
const { app } = require("../../src/app");

describe("POST /api/parcel", () => {
  it("should route a manual parcel successfully", async () => {
    const response = await request(app)
      .post("/api/parcel")
      .send({ weight: 1, value: 900, country: "India", name: "Parcel" })
      .set("Accept", "application/json");

    expect(response.status).toBe(200);
    expect(response.body.departments).toEqual(["Mail"]);
    expect(response.body.requiresInsurance).toBe(false);
  });
});
