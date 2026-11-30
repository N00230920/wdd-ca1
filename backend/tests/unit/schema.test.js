// Tests for the Zod schemas that validate the request bodies for the auth and files routes
import { describe, test, expect } from "vitest";
import { registerSchema, loginSchema } from "../../src/schemas/auth.schemas.js";
import { updateFileSchema } from "../../src/schemas/files.schemas.js";

describe("registerSchema", () => {
  const valid = {
    first_name: "  Ada ",
    last_name: "Lovelace",
    email: "ada@example.com",
    password: "password123",
  };

  test("accepts valid details and trims spaces from names", () => {
    const result = registerSchema.safeParse(valid);
    expect(result.success).toBe(true);
    expect(result.data.first_name).toBe("Ada");
  });
  // safeParse() never throws. It returns { success, data } or { success, error }.

  test("rejects a password shorter than 8 characters", () => {
    const result = registerSchema.safeParse({ ...valid, password: "short" });
    expect(result.success).toBe(false);
    expect(result.error.issues[0].message).toBe(
      "Password must be at least 8 characters",
    );
  });

  test("rejects a first name that is only spaces", () => {
    const result = registerSchema.safeParse({ ...valid, first_name: "   " });
    expect(result.success).toBe(false);
  });
});

describe("loginSchema", () => {
  test("rejects an invalid email", () => {
    const result = loginSchema.safeParse({ email: "nope", password: "x" });
    expect(result.success).toBe(false);
    expect(result.error.issues[0].path).toEqual(["email"]);
  });
});

describe("updateFileSchema", () => {
  test("allows an empty body, because both fields are optional", () => {
    expect(updateFileSchema.safeParse({}).success).toBe(true);
  });

  test("rejects is_starred when it is not a boolean", () => {
    const result = updateFileSchema.safeParse({ is_starred: "yes" });
    expect(result.success).toBe(false);
  });
});
