// US01 - Chức năng Đăng nhập (Login function)
// Tương ứng Jira: ATS7 (login thành công), ATS8 (login thất bại)
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const users = require('../data/users');

test.describe('US01 - Login function', () => {
  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('ATS7 - Verify login successful (positive)', async ({ page }) => {
    await loginPage.login(users.standardUser.username, users.standardUser.password);

    // Sau khi đăng nhập đúng -> chuyển sang trang sản phẩm
    await expect(page).toHaveURL(/inventory/);
    await expect(page.locator('.title')).toHaveText('Products');
  });

  test('ATS8 - Verify login fail with locked out user (negative)', async () => {
    await loginPage.login(users.lockedUser.username, users.lockedUser.password);

    await expect(loginPage.errorMessage).toContainText('locked out');
  });

  test('ATS8b - Verify login fail with invalid credentials (negative)', async () => {
    await loginPage.login(users.invalidUser.username, users.invalidUser.password);

    await expect(loginPage.errorMessage).toContainText('do not match');
  });
});
