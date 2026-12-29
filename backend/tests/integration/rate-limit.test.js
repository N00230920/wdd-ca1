import { describe, expect, test, vi } from "vitest";

// Runs before the imports below, so the app reads this limit when it starts.
// A low limit means the tests don't need many requests to reach it.
vi.hoisted(() => {
  process.env.FILES_RATE_LIMIT = "3";
});

import { api, auth, registerUser } from "./helpers.js";

function uploadFile(token, name) {
  return api
    .post("/api/files")
    .set(auth(token))
    .attach("files", Buffer.from("test file"), name);
}

describe("rate limiting", () => {
  test("blocks the fourth file upload in a minute", async () => {
    const { token } = await registerUser();

    for (let i = 0; i < 3; i++) {
      const res = await uploadFile(token, `rate-limit-${i}.txt`);
      expect(res.status).toBe(201);
    }

    const res = await uploadFile(token, "rate-limit-fourth.txt");

    expect(res.status).toBe(429);
    expect(res.body).toEqual({
      error: "Too many files. Please try again later.",
    });
  });

  test("still lets the file list be read", async () => {
    const { token } = await registerUser();
    const res = await api.get("/api/files").set(auth(token));

    expect(res.status).toBe(200);
  });
});