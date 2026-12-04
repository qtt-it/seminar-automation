// Playwright Test. Locators wait for the element and assertions retry,
// so there are no explicit waits.
import { expect, test, type Page } from "@playwright/test";

async function login(page: Page, username: string, password: string) {
  await page.goto("/login");
  await page.getByTestId("username").fill(username);
  await page.getByTestId("password").fill(password);
  await page.getByTestId("login-btn").click();
}

test.beforeEach(async ({ request }) => {
  await request.post("/api/test/reset");
});

test("S1 sign in with a valid account", async ({ page }) => {
  await login(page, "demo", "demo123");
  await expect(page).toHaveURL(/\/products$/);
  await expect(page.getByTestId("user-greeting")).toContainText("Demo Customer");
});

test("S2 sign in is rejected when the password is wrong", async ({ page }) => {
  await login(page, "demo", "wrong-password");
  await expect(page.getByTestId("login-error")).toHaveText("Invalid username or password");
  await expect(page).toHaveURL(/\/login$/);
});

test("S3 buy a product from catalogue to confirmation", async ({ page }) => {
  await login(page, "demo", "demo123");
  await expect(page).toHaveURL(/\/products$/);
  await page.locator('[data-testid="product-card"][data-product-id="1"]').getByTestId("add-to-cart").click();
  await expect(page.getByTestId("cart-badge")).toHaveText("1");
  await page.getByTestId("cart-link").click();
  await page.getByTestId("checkout-btn").click();
  await page.getByTestId("fullName").fill("Nguyen Van A");
  await page.getByTestId("phone").fill("0901234567");
  await page.getByTestId("address").fill("8 Nguyen Van Trang, District 1");
  await page.getByTestId("city").fill("Ho Chi Minh City");
  await expect(page.getByTestId("summary-total")).toHaveText("$129.50");
  await page.getByTestId("place-order").click();
  await expect(page).toHaveURL(/\/orders\/ORD-\d+/);
  await expect(page.getByTestId("order-status")).toHaveText("PENDING");
});
