import { test, expect } from "@playwright/test";
import { shoot } from "./evidence";

test.beforeEach(async ({ request }) => {
  await request.post("/api/cart/reset");
});

test("ATS15 checkout end to end", async ({ page }) => {
  await page.goto("/login");
  await page.getByTestId("username").fill("demo");
  await page.getByTestId("password").fill("demo123");
  await shoot(page, page.getByTestId("login-btn"), "ATS15-1-sign in as demo user");

  await page.getByTestId("login-btn").click();
  await expect(page.getByTestId("products-title")).toBeVisible();
  await shoot(page, page.getByTestId("products-title"), "ATS15-2-product catalogue opened");

  await page.getByTestId("add-to-cart").first().click();
  await expect(page.getByTestId("cart-badge")).toHaveText("1");
  await shoot(page, page.getByTestId("cart-badge"), "ATS15-3-product added to cart");

  await page.getByTestId("cart-badge").click();
  await shoot(page, page.getByTestId("checkout-btn"), "ATS15-4-cart holds the product");

  await page.getByTestId("checkout-btn").click();
  await page.getByTestId("first-name").fill("Jane");
  await page.getByTestId("last-name").fill("Doe");
  await page.getByTestId("address").fill("123 Market St");
  await shoot(page, page.getByTestId("place-order"), "ATS15-5-shipping details filled in");

  await page.getByTestId("place-order").click();
  const success = page.getByTestId("order-success");
  await expect(success).toHaveText("Order placed successfully");
  await shoot(page, success, "ATS15-6-order confirmed");
});
