import { test, expect } from "@playwright/test";
import { shoot } from "./evidence";

test("ATS7 login success", async ({ page }) => {
  await page.goto("/login");
  await page.getByTestId("username").fill("demo");
  await page.getByTestId("password").fill("demo123");
  await page.getByTestId("login-btn").click();

  await expect(page).toHaveURL(/\/products/);
  await expect(page.getByTestId("products-title")).toBeVisible();
  await shoot(page, page.getByTestId("products-title"), "ATS7");
});

test("ATS8 login fail", async ({ page }) => {
  await page.goto("/login");
  await page.getByTestId("username").fill("demo");
  await page.getByTestId("password").fill("wrong");
  await page.getByTestId("login-btn").click();

  const err = page.getByTestId("login-error");
  await expect(err).toHaveText("Invalid username or password");
  await shoot(page, err, "ATS8");
});
