import { beforeEach, afterAll } from "vitest";
import { pool } from "../../src/db.js";

// Every test starts with empty tables, so tests can't affect each other.
// Deleting users also deletes their files (ON DELETE CASCADE in schema.js).
beforeEach(async () => {
  await pool.query("DELETE FROM users");
});

// Close the database connections, or Vitest waits for them and never exits.
afterAll(async () => {
  await pool.end();
});
