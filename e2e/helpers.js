import { expect } from "@playwright/test";

// A new email every run, e.g. e2e-1764245000000-x7k2@example.com, so tests never clash
export function uniqueEmail() {
  return `e2e-${Date.now()}-${Math.random().toString(36).slice(2, 6)}@example.com`;
}

// Fills in the register form like a real user and waits for the files page.
// getByLabel finds inputs by their <label>, the same way screen readers do.
export async function registerNewUser(page, firstName = "Ada") {
  const email = uniqueEmail();
  await page.goto("/register");
  await page.getByLabel("First name").fill(firstName);
  await page.getByLabel("Last name").fill("Lovelace");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password").fill("password123");
  await page.getByRole("button", { name: "Create account" }).click();
  await expect(page).toHaveURL("/");
  return email;
}
