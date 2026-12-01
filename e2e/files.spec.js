import { test, expect } from "@playwright/test";
import { registerNewUser } from "./helpers.js";

test("upload, rename, star and delete a file", async ({ page }) => {
  await registerNewUser(page);

  // The Upload button opens a hidden <input type="file">. Playwright can
  // give that input a file directly, without the operating system's file picker.
  await page.locator('input[type="file"]').setInputFiles({
    name: "notes.txt",
    mimeType: "text/plain",
    buffer: Buffer.from("hello"),
  });

  // Each file in the list is a button with its name in it. Click it to open the details panel.
  await page.getByRole("button", { name: /notes\.txt/ }).click();
  await expect(page.getByRole("heading", { name: "notes.txt" })).toBeVisible();

  // Rename (the pencil button's aria-label is "Rename")
  await page.getByRole("button", { name: "Rename" }).click();
  await page.getByLabel("Name").fill("renamed.txt");
  await page.getByRole("button", { name: "Save" }).click();
  await expect(page.getByRole("heading", { name: "renamed.txt" })).toBeVisible();

  // Star: the button's label changes from "Star" to "Unstar"
  await page.getByRole("button", { name: "Star", exact: true }).click();
  await expect(page.getByRole("button", { name: "Unstar" })).toBeVisible();

  // Delete, then confirm in the dialog
  await page.getByRole("button", { name: "Delete" }).click();
  await page
    .getByRole("alertdialog")
    .getByRole("button", { name: "Delete" })
    .click();
  await expect(page.getByText("renamed.txt")).toHaveCount(0);
});

test("change your name on the account page", async ({ page }) => {
  await registerNewUser(page, "Ada");
  await page.goto("/account");

  await page.getByLabel("First name").fill("Grace");
  await page.getByLabel("First name").press("Enter"); // submits the Name form only
  await expect(page.getByText("Saved")).toBeVisible();

  // The header uses the same user from AuthContext, so it updates too
  await expect(page.getByRole("banner").getByText("Grace")).toBeVisible();
});
