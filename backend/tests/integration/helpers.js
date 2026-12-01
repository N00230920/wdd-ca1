import request from "supertest";
import app from "../../src/app.js";

// Supertest sends real HTTP requests to the Express app without needing
// app.listen(). Use it like: await api.get("/health")
export const api = request(app);

// Registers a new user through the API and returns the token and user.
// Each call uses a different email, so a test can make several users.
let count = 0;
export async function registerUser(overrides = {}) {
  count += 1;
  const body = {
    first_name: "Ada",
    last_name: "Lovelace",
    email: `user${count}@example.com`,
    password: "password123",
    ...overrides,
  };
  const res = await api.post("/api/auth/register").send(body);
  if (res.status !== 201) {
    throw new Error(
      `Register failed: ${res.status} ${JSON.stringify(res.body)}`,
    );
  }
  return {
    token: res.body.token,
    user: res.body.user,
    password: body.password,
  };
}

// The Authorization header that requireAuth expects
export function auth(token) {
  return { Authorization: `Bearer ${token}` };
}
