import { describe, test, expect } from "vitest";
import { api, registerUser, auth } from "./helpers.js";

// Sends a login request
function login(email, password) {
  return api.post("/api/auth/login").send({ email, password });
}

describe("register", () => {
  test("creates a user and returns a token, but never the password", async () => {
    const res = await api.post("/api/auth/register").send({
      first_name: "Ada",
      last_name: "Lovelace",
      email: "ada@example.com",
      password: "password123",
    });

    expect(res.status).toBe(201);
    expect(res.body.token).toEqual(expect.any(String));
    expect(res.body.user.email).toBe("ada@example.com");
    // The password hash must never leave the server
    expect(res.body.user).not.toHaveProperty("password");
    expect(res.body.user).not.toHaveProperty("password_hash");
  });

  test("refuses a taken email (409) and invalid data (400)", async () => {
    await registerUser({ email: "taken@example.com" });

    // 409 comes from the UNIQUE rule on users.email in the database
    const taken = await api.post("/api/auth/register").send({
      first_name: "Ada",
      last_name: "Lovelace",
      email: "taken@example.com",
      password: "password123",
    });
    expect(taken.status).toBe(409);

    // 400 comes from the validate middleware, which names the bad field
    const invalid = await api.post("/api/auth/register").send({
      first_name: "Ada",
      last_name: "Lovelace",
      email: "new@example.com",
      password: "short", // less than 8 characters
    });
    expect(invalid.status).toBe(400);
    expect(invalid.body.field).toBe("password");
  });
});

describe("login", () => {
  test("accepts only the right email and password", async () => {
    const { user, password } = await registerUser();

    const ok = await login(user.email, password);
    expect(ok.status).toBe(200);
    expect(ok.body.user.id).toBe(user.id);

    // A wrong password and an unknown email get the same answer, so nobody
    // can use the login form to find out who has an account
    const wrongPassword = await login(user.email, "wrong-password");
    const unknownEmail = await login("nobody@example.com", password);
    expect(wrongPassword.status).toBe(401);
    expect(unknownEmail.body).toEqual(wrongPassword.body);
  });
});

describe("/api/auth/me", () => {
  test("needs a valid token", async () => {
    // No token at all
    const none = await api.get("/api/auth/me");
    expect(none.status).toBe(401);

    // A token this server did not sign (checked in utils/token.js)
    const fake = await api.get("/api/auth/me").set(auth("not-a-real-token"));
    expect(fake.status).toBe(401);
  });

  test("returns the logged in user", async () => {
    const { token, user } = await registerUser();
    const res = await api.get("/api/auth/me").set(auth(token));
    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({ id: user.id, storage_used_bytes: 0 });
  });

  test("changing the password replaces the old one", async () => {
    const { token, user, password } = await registerUser();
    const res = await api
      .put("/api/auth/me/password")
      .set(auth(token))
      .send({ current_password: password, new_password: "new-password-456" });
    expect(res.status).toBe(204);

    // The old password stops working, and the new one works
    expect((await login(user.email, password)).status).toBe(401);
    expect((await login(user.email, "new-password-456")).status).toBe(200);
  });
});
