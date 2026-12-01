import { describe, test, expect } from "vitest";
import { api } from "./helpers.js";

describe("health and unknown routes", () => {
  test("GET /health says ok, which means the API reached the database", async () => {
    const res = await api.get("/health");
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: "ok" });
  });

  test("an unknown URL goes to the unknownEndpoint middleware", async () => {
    const res = await api.get("/api/does-not-exist");
    expect(res.status).toBe(404);
    expect(res.body).toEqual({ error: "Not found" });
  });
});
