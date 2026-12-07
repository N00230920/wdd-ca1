import { describe, test, expect } from "vitest";
import { HttpError } from "../../src/utils/httpError.js";

// describe() groups related tests; test() is one test case.
describe("HttpError", () => {
  test("stores the HTTP status and the message", () => {
    const err = new HttpError(404, "File not found");

    // expect(actual).toBe(expected) fails the test if they differ
    expect(err.status).toBe(404);
    expect(err.message).toBe("File not found");
  });

  test("is a real Error, so it can be thrown and caught", () => {
    expect(new HttpError(400, "Bad")).toBeInstanceOf(Error);
  });
});
