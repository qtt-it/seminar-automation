import { test, expect } from "@playwright/test";
import { shoot } from "./evidence";

test.beforeEach(async ({ request }) => {
  await request.post("/api/cart/reset");
});

test("ATS15 checkout end to end", async ({ page }) => {
  await page.goto("/login");
  await page.getByTestId("username").fill("demo");
  await page.getByTestId("password").fill("demo123");
  await page.getByTestId("login-btn").click();
  await expect(page.getByTestId("products-title")).toBeVisible();

  await page.getByTestId("add-to-cart").first().click();
  await expect(page.getByTestId("cart-badge")).toHaveText("1");

  await page.getByTestId("cart-badge").click();
  await page.getByTestId("checkout-btn").click();

  await page.getByTestId("first-name").fill("Jane");
  await page.getByTestId("last-name").fill("Doe");
  await page.getByTestId("address").fill("123 Market St");
  await page.getByTestId("place-order").click();

  const success = page.getByTestId("order-success");
  await expect(success).toHaveText("Order placed successfully");
  await shoot(page, success, "ATS15");
});
