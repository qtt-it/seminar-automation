// US04 - Thanh toán (Checkout) - luồng end-to-end hoàn chỉnh
// Tương ứng Jira: ATS15 (checkout successful) - đây là test chính demo trong seminar
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { CartPage } = require('../pages/CartPage');
const { CheckoutPage } = require('../pages/CheckoutPage');
const users = require('../data/users');

test.describe('US04 - Checkout', () => {
  test('ATS15 - Verify checkout successful (end to end)', async ({ page }) => {
    // 1. Đăng nhập
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(users.standardUser.username, users.standardUser.password);

    // 2. Thêm sản phẩm vào giỏ
    const inventory = new InventoryPage(page);
    await inventory.addToCart('sauce-labs-backpack');
    await expect(inventory.cartBadge).toHaveText('1');

    // 3. Mở giỏ hàng -> kiểm tra có 1 sản phẩm
    await inventory.openCart();
    const cart = new CartPage(page);
    await expect(cart.items).toHaveCount(1);

    // 4. Bấm Checkout và điền thông tin
    await cart.checkout();
    const checkout = new CheckoutPage(page);
    await checkout.fillInformation(
      users.checkoutInfo.firstName,
      users.checkoutInfo.lastName,
      users.checkoutInfo.postalCode,
    );

    // 5. Hoàn tất đơn hàng
    await checkout.finish();

    // 6. Kiểm tra thông báo đặt hàng thành công
    await expect(checkout.completeHeader).toHaveText('Thank you for your order!');
    await expect(page).toHaveURL(/checkout-complete/);
  });
});
