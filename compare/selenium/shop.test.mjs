// Selenium WebDriver 4 + node:test. Every wait is written out by hand:
// WebDriver does not wait for elements or text on its own.
import { after, before, beforeEach, test } from "node:test";
import assert from "node:assert/strict";
import { Builder, By, until } from "selenium-webdriver";
import chrome from "selenium-webdriver/chrome.js";

const BASE = process.env.BASE_URL || "http://localhost:3100";
const TIMEOUT = 10_000;
const tid = (id) => By.css(`[data-testid="${id}"]`);
let driver;

const find = (id) => driver.wait(until.elementLocated(tid(id)), TIMEOUT);
const textIs = async (id, expected) => {
  await driver.wait(async () => {
    const els = await driver.findElements(tid(id));
    return els.length > 0 && (await els[0].getText().catch(() => "")) === expected;
  }, TIMEOUT, `${id} never showed "${expected}"`).catch(async (e) => { const els = await driver.findElements(tid(id)); throw new Error(`${e.message}; last value: ${els.length ? JSON.stringify(await els[0].getText()) : "element missing"}; url ${await driver.getCurrentUrl()}`); });
};
const pathIs = (re) => driver.wait(async () => re.test(new URL(await driver.getCurrentUrl()).pathname), TIMEOUT);
const type = async (id, value) => (await find(id)).sendKeys(value);
const click = async (id) => {
  const el = await find(id);
  await driver.wait(until.elementIsEnabled(el), TIMEOUT);
  await el.click();
};

async function login(username, password) {
  await driver.get(`${BASE}/login`);
  await type("username", username);
  await type("password", password);
  await click("login-btn");
}

before(async () => {
  const options = new chrome.Options().addArguments("--headless=new", "--window-size=1280,720");
  driver = await new Builder().forBrowser("chrome").setChromeOptions(options).build();
});
after(() => driver?.quit());
beforeEach(async () => {
  await fetch(`${BASE}/api/test/reset`, { method: "POST" });
  await driver.manage().deleteAllCookies();
});

test("S1 sign in with a valid account", async () => {
  await login("demo", "demo123");
  await pathIs(/^\/products$/);
  const greeting = await find("user-greeting");
  await driver.wait(until.elementTextContains(greeting, "Demo Customer"), TIMEOUT);
});

test("S2 sign in is rejected when the password is wrong", async () => {
  await login("demo", "wrong-password");
  await textIs("login-error", "Invalid username or password");
  assert.equal(new URL(await driver.getCurrentUrl()).pathname, "/login");
});

test("S3 buy a product from catalogue to confirmation", async () => {
  await login("demo", "demo123");
  await pathIs(/^\/products$/);
  const add = await driver.wait(until.elementLocated(By.css('[data-testid="product-card"][data-product-id="1"] [data-testid="add-to-cart"]')), TIMEOUT);
  await add.click();
  await textIs("cart-badge", "1");
  await click("cart-link");
  await click("checkout-btn");
  for (const [id, value] of [["fullName", "Nguyen Van A"], ["phone", "0901234567"], ["address", "8 Nguyen Van Trang, District 1"], ["city", "Ho Chi Minh City"]]) {
    const el = await find(id);
    await el.clear();
    await el.sendKeys(value);
  }
  await textIs("summary-total", "$129.50");
  await click("place-order");
  await pathIs(/^\/orders\/ORD-\d+$/);
  await textIs("order-status", "PENDING");
});
