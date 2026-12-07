import { test, expect } from "@playwright/test";
import { registerNewUser } from "./helpers.js";

test("a logged-out visitor is sent to the login page", async ({ page }) => {
  await page.goto("/"); // AppLayout redirects when there's no user
  await expect(page).toHaveURL("/login");
});

test("register, log out and log back in", async ({ page }) => {
  const email = await registerNewUser(page);

  await page.getByRole("button", { name: "Log out" }).click();
  await expect(page).toHaveURL("/login");

  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password").fill("password123");
  await page.getByRole("button", { name: "Log in" }).click();

  await expect(page).toHaveURL("/");
  await expect(page.getByRole("banner").getByText("Ada")).toBeVisible(); // name in the header
});

test("shows the API's error for a wrong password", async ({ page }) => {
  const email = await registerNewUser(page);
  await page.getByRole("button", { name: "Log out" }).click();

  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password").fill("wrong-password");
  await page.getByRole("button", { name: "Log in" }).click();

  // Needs errorHandler to send JSON; otherwise the page shows "sent back something unexpected"
  await expect(page.getByText("Email or password is incorrect")).toBeVisible();
});
