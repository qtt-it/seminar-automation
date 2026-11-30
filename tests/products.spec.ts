import { test, expect, Page } from "@playwright/test";
import { shoot } from "./evidence";

test.beforeEach(async ({ request }) => {
  await request.post("/api/cart/reset");
});

async function login(page: Page) {
  await page.goto("/login");
  await page.getByTestId("username").fill("demo");
  await page.getByTestId("password").fill("demo123");
  await page.getByTestId("login-btn").click();
  await expect(page.getByTestId("products-title")).toBeVisible();
}

test("ATS9 products list shows 6", async ({ page }) => {
  await login(page);
  const cards = page.getByTestId("product-card");
  await expect(cards).toHaveCount(6);
  await shoot(page, page.locator(".grid").first(), "ATS9");
});

test("ATS12 add to cart updates badge", async ({ page }) => {
  await login(page);
  await page.getByTestId("add-to-cart").first().click();
  const badge = page.getByTestId("cart-badge");
  await expect(badge).toHaveText("1");
  await shoot(page, badge, "ATS12");
});
