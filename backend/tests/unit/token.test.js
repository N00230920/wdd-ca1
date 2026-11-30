import { describe, expect, test } from "vitest";
import jwt from "jsonwebtoken";
import { createToken, getUserIdFromToken } from "../../src/utils/token.js";

describe("login tokens", () => {
  test("gives back the same user id that the token was made for", () => {
    // Creates a token, then reads the user id back from it
    const token = createToken("user-123");
    expect(getUserIdFromToken(token)).toBe("user-123");
  });
  // Tests that the token is actually a JWT by checking the format
  test("returns null for a token that is not a JWT", () => {
    expect(getUserIdFromToken("not-a-token")).toBeNull();
  });

  test("returns null for a token signed with a different secret", () => {
    // Someone trying to forge a token without knowing APP_SECRET
    const forged = jwt.sign({ sub: "user-123" }, "wrong-secret");
    expect(getUserIdFromToken(forged)).toBeNull();
  });

  test("returns null for an expired token", () => {
    // Signed with the right secret, but it expired 10 seconds ago
    const expired = jwt.sign({ sub: "user-123" }, "test-secret", {
      expiresIn: -10,
    });
    // The signature is correct, but the token has expired, so getUserIdFromToken should return null
    expect(getUserIdFromToken(expired)).toBeNull();
  });
});
