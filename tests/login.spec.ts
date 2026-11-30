import { test, expect } from "@playwright/test";
import { shoot } from "./evidence";

test("ATS7 login success", async ({ page }) => {
  await page.goto("/login");
  await shoot(page, page.getByTestId("username"), "ATS7-1-login form is shown");

  await page.getByTestId("username").fill("demo");
  await page.getByTestId("password").fill("demo123");
  await shoot(page, page.getByTestId("password"), "ATS7-2-valid credentials entered");

  await page.getByTestId("login-btn").click();
  await expect(page).toHaveURL(/\/products/);
  await expect(page.getByTestId("products-title")).toBeVisible();
  await shoot(page, page.getByTestId("products-title"), "ATS7-3-redirected to products");
});

test("ATS8 login fail with wrong password", async ({ page }) => {
  await page.goto("/login");
  await page.getByTestId("username").fill("demo");
  await page.getByTestId("password").fill("wrong");
  await shoot(page, page.getByTestId("password"), "ATS8-1-wrong password entered");

  await page.getByTestId("login-btn").click();
  const err = page.getByTestId("login-error");
  await expect(err).toHaveText("Invalid username or password");
  await shoot(page, err, "ATS8-2-error message shown");

  // the user must stay on the login page
  await expect(page).toHaveURL(/\/login/);
  await shoot(page, page.getByTestId("login-btn"), "ATS8-3-still on login page");
});

test("ATS8b login fail with unknown user", async ({ page }) => {
  await page.goto("/login");
  await page.getByTestId("username").fill("nobody");
  await page.getByTestId("password").fill("demo123");
  await shoot(page, page.getByTestId("username"), "ATS8b-1-unknown username entered");

  await page.getByTestId("login-btn").click();
  const err = page.getByTestId("login-error");
  await expect(err).toHaveText("Invalid username or password");
  await shoot(page, err, "ATS8b-2-error message shown");
});
