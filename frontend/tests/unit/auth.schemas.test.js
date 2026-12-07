// Tests for the Zod schemas that check the login, register, profile and
// change password forms before they're sent to the backend
import { describe, test, expect } from "vitest";
import {
  loginSchema,
  registerSchema,
  updateMeSchema,
  changePasswordSchema,
} from "../../src/schemas/auth.js";

// safeParse() never throws. It returns { success, data } or { success, error }.
// The forms show one message per field, so the tests check the first one.
function firstIssue(result) {
  return {
    path: result.error.issues[0].path,
    message: result.error.issues[0].message,
  };
}

describe("loginSchema", () => {
  const valid = { email: "ada@example.com", password: "x" };

  test("accepts an email and any non-empty password", () => {
    expect(loginSchema.safeParse(valid).success).toBe(true);
  });

  test("rejects an invalid email", () => {
    const result = loginSchema.safeParse({ ...valid, email: "nope" });
    expect(result.success).toBe(false);
    expect(firstIssue(result)).toEqual({
      path: ["email"],
      message: "Enter a valid email address",
    });
  });

  test("rejects an empty password", () => {
    const result = loginSchema.safeParse({ ...valid, password: "" });
    expect(result.success).toBe(false);
    expect(firstIssue(result)).toEqual({
      path: ["password"],
      message: "Password is required",
    });
  });

  test("rejects a form with nothing filled in", () => {
    const result = loginSchema.safeParse({});
    expect(result.success).toBe(false);
    const fields = result.error.issues.map((issue) => issue.path[0]);
    expect(fields).toEqual(expect.arrayContaining(["email", "password"]));
  });
});

describe("registerSchema", () => {
  const valid = {
    first_name: "Ada",
    last_name: "Lovelace",
    email: "ada@example.com",
    password: "password123",
  };

  test("accepts valid details", () => {
    expect(registerSchema.safeParse(valid).success).toBe(true);
  });

  test("trims spaces from both names", () => {
    const result = registerSchema.safeParse({
      ...valid,
      first_name: "  Ada ",
      last_name: " Lovelace  ",
    });
    expect(result.success).toBe(true);
    expect(result.data.first_name).toBe("Ada");
    expect(result.data.last_name).toBe("Lovelace");
  });

  test("rejects a first name that is only spaces", () => {
    const result = registerSchema.safeParse({ ...valid, first_name: "   " });
    expect(result.success).toBe(false);
    expect(firstIssue(result)).toEqual({
      path: ["first_name"],
      message: "First name is required",
    });
  });

  test("rejects an empty last name", () => {
    const result = registerSchema.safeParse({ ...valid, last_name: "" });
    expect(result.success).toBe(false);
    expect(firstIssue(result)).toEqual({
      path: ["last_name"],
      message: "Last name is required",
    });
  });

  test("accepts names of exactly 100 characters", () => {
    const name = "a".repeat(100);
    const result = registerSchema.safeParse({
      ...valid,
      first_name: name,
      last_name: name,
    });
    expect(result.success).toBe(true);
  });

  test("rejects a first name longer than 100 characters", () => {
    const result = registerSchema.safeParse({
      ...valid,
      first_name: "a".repeat(101),
    });
    expect(result.success).toBe(false);
    expect(firstIssue(result).message).toBe(
      "First name must be 100 characters or less",
    );
  });

  test("rejects a last name longer than 100 characters", () => {
    const result = registerSchema.safeParse({
      ...valid,
      last_name: "a".repeat(101),
    });
    expect(result.success).toBe(false);
    expect(firstIssue(result).message).toBe(
      "Last name must be 100 characters or less",
    );
  });

  test("checks the length after trimming", () => {
    // 100 letters with spaces around them is still 100 characters
    const result = registerSchema.safeParse({
      ...valid,
      first_name: `  ${"a".repeat(100)}  `,
    });
    expect(result.success).toBe(true);
  });

  test("rejects an invalid email", () => {
    const result = registerSchema.safeParse({
      ...valid,
      email: "ada@",
    });
    expect(result.success).toBe(false);
    expect(firstIssue(result)).toEqual({
      path: ["email"],
      message: "Enter a valid email address",
    });
  });

  test("accepts a password of exactly 8 characters", () => {
    const result = registerSchema.safeParse({ ...valid, password: "12345678" });
    expect(result.success).toBe(true);
  });

  test("rejects a password shorter than 8 characters", () => {
    const result = registerSchema.safeParse({ ...valid, password: "1234567" });
    expect(result.success).toBe(false);
    expect(firstIssue(result)).toEqual({
      path: ["password"],
      message: "Password must be at least 8 characters",
    });
  });
});

describe("updateMeSchema", () => {
  const valid = { first_name: "Ada", last_name: "Lovelace" };

  test("accepts both names", () => {
    expect(updateMeSchema.safeParse(valid).success).toBe(true);
  });

  test("trims spaces from the names", () => {
    const result = updateMeSchema.safeParse({
      first_name: " Ada ",
      last_name: " Lovelace ",
    });
    expect(result.data).toEqual(valid);
  });

  test("rejects a last name that is only spaces", () => {
    const result = updateMeSchema.safeParse({ ...valid, last_name: "  " });
    expect(result.success).toBe(false);
    expect(firstIssue(result)).toEqual({
      path: ["last_name"],
      message: "Last name is required",
    });
  });

  test("rejects a first name longer than 100 characters", () => {
    const result = updateMeSchema.safeParse({
      ...valid,
      first_name: "a".repeat(101),
    });
    expect(result.success).toBe(false);
    expect(firstIssue(result).message).toBe(
      "First name must be 100 characters or less",
    );
  });

  test("leaves out fields the profile form doesn't have", () => {
    const result = updateMeSchema.safeParse({
      ...valid,
      email: "other@example.com",
    });
    expect(result.success).toBe(true);
    expect(result.data).not.toHaveProperty("email");
  });
});

describe("changePasswordSchema", () => {
  const valid = { current_password: "old", new_password: "newpassword" };

  test("accepts any current password and a new one of 8 or more characters", () => {
    expect(changePasswordSchema.safeParse(valid).success).toBe(true);
  });

  test("rejects an empty current password", () => {
    const result = changePasswordSchema.safeParse({
      ...valid,
      current_password: "",
    });
    expect(result.success).toBe(false);
    expect(firstIssue(result)).toEqual({
      path: ["current_password"],
      message: "Current password is required",
    });
  });

  test("rejects a new password shorter than 8 characters", () => {
    const result = changePasswordSchema.safeParse({
      ...valid,
      new_password: "short",
    });
    expect(result.success).toBe(false);
    expect(firstIssue(result)).toEqual({
      path: ["new_password"],
      message: "Password must be at least 8 characters",
    });
  });
});
