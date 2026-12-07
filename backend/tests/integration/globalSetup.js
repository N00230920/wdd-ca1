import fs from "node:fs/promises";
import mysql from "mysql2/promise";
import { drizzle } from "drizzle-orm/mysql2";
import { migrate } from "drizzle-orm/mysql2/migrator";
import { TEST_ENV } from "./testEnv.js";

// Vitest runs this once, before any test file.
// It does not get the `env` from the config, so it uses TEST_ENV directly.
export default async function setup() {
  const connection = await mysql.createConnection({
    host: TEST_ENV.DB_HOST,
    port: Number(TEST_ENV.DB_PORT),
    user: TEST_ENV.DB_USER,
    password: TEST_ENV.DB_PASSWORD,
  });

  // Start from an empty database every run, then build the tables with the
  // same migrations production uses (see db/migrate.js).
  await connection.query(`DROP DATABASE IF EXISTS ${TEST_ENV.DB_NAME}`);
  await connection.query(`CREATE DATABASE ${TEST_ENV.DB_NAME}`);
  await connection.changeUser({ database: TEST_ENV.DB_NAME });
  await migrate(drizzle(connection), { migrationsFolder: "db/migrations" });
  await connection.end();

  // Vitest calls the returned function after every test file has finished
  return async function teardown() {
    await fs.rm(TEST_ENV.UPLOAD_DIR, { recursive: true, force: true });
  };
}
