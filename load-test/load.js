import http from "k6/http";
import { check, sleep } from "k6";

const BASE_URL = __ENV.BASE_URL || "http://localhost:8000";
const EMAIL = __ENV.EMAIL;
const PASSWORD = __ENV.PASSWORD;

export const options = {
  stages: [
    { duration: "30s", target: 3 },
    { duration: "1m", target: 5 },
    { duration: "30s", target: 0 },
  ],
  thresholds: {
    checks: ["rate==1"],
    http_req_duration: ["p(95)<800"],
  },
};

export function setup() {
  if (!EMAIL || !PASSWORD) {
    throw new Error("Pass EMAIL and PASSWORD to k6 with -e");
  }

  const login = http.post(
    `${BASE_URL}/api/auth/login`,
    JSON.stringify({ email: EMAIL, password: PASSWORD }),
    { headers: { "Content-Type": "application/json" } },
  );

  if (login.status !== 200) {
    throw new Error(`Login failed with HTTP ${login.status}`);
  }

  const token = login.json("token");
  if (!token) {
    throw new Error("Login response did not contain a token");
  }

  return { token };
}

export default function (data) {
  const files = http.get(`${BASE_URL}/api/files`, {
    headers: { Authorization: `Bearer ${data.token}` },
  });

  check(files, {
    "file list returns 200": (res) => res.status === 200,
  });

  sleep(1 + Math.random() * 2);
}