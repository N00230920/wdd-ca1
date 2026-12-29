import http from "k6/http";
import { check } from "k6";

const BASE_URL = __ENV.BASE_URL || "http://localhost:8000";
const EMAIL = __ENV.EMAIL;
const PASSWORD = __ENV.PASSWORD;

export const options = {
  vus: 1,
  iterations: 1,
  thresholds: {
    checks: ["rate==1"],
  },
};

export default function () {
  const health = http.get(`${BASE_URL}/health`);
  check(health, {
    "health check returns 200": (res) => res.status === 200,
  });

  if (!EMAIL || !PASSWORD) {
    throw new Error("Set EMAIL and PASSWORD environment variables");
  }

  const login = http.post(
    `${BASE_URL}/api/auth/login`,
    JSON.stringify({ email: EMAIL, password: PASSWORD }),
    { headers: { "Content-Type": "application/json" } },
  );

  const loginOk = check(login, {
    "login returns 200": (res) => res.status === 200,
    "login returns a token": (res) => Boolean(res.json("token")),
  });

  if (!loginOk) return;

  const token = login.json("token");
  const authHeaders = { Authorization: `Bearer ${token}` };

  const files = http.get(`${BASE_URL}/api/files`, {
    headers: authHeaders,
  });
  check(files, {
    "file list returns 200": (res) => res.status === 200,
  });

  const filename = `k6-smoke-${__VU}-${__ITER}.txt`;
  const upload = http.post(
    `${BASE_URL}/api/files`,
    {
      files: http.file("Smoke test upload", filename, "text/plain"),
    },
    { headers: authHeaders },
  );
  check(upload, {
    "file upload returns 201": (res) => res.status === 201,
  });
}