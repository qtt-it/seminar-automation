// US02 - Xem danh sách sản phẩm (Product list)
// Tương ứng Jira: ATS9
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const users = require('../data/users');

test.describe('US02 - Product list', () => {
  let inventory;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(users.standardUser.username, users.standardUser.password);
    inventory = new InventoryPage(page);
  });

  test('ATS9 - Verify product list is displayed', async () => {
    await expect(inventory.title).toHaveText('Products');
    // saucedemo có đúng 6 sản phẩm
    await expect(inventory.items).toHaveCount(6);
  });
});
