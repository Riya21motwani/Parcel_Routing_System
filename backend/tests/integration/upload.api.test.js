/**
 * @file upload.api.test.js
 * @description Validates the XML upload endpoint and batch response structure.
 */
const request = require("supertest");
const fs = require("fs");
const path = require("path");
const { app } = require("../../src/app");

describe("POST /api/upload", () => {
  it("should accept a valid XML file and return parsed container data", async () => {
    const filePath = path.join(__dirname, "..", "..", "data", "Container.xml");
    const response = await request(app)
      .post("/api/upload")
      .attach("file", filePath);

    expect(response.status).toBe(200);
    expect(response.body.parcels).toBeInstanceOf(Array);
    expect(response.body.parcels.length).toBeGreaterThan(0);
  });
});
