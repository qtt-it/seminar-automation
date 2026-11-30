// Page Object cho luồng Thanh toán (checkout) gồm 2 bước + trang hoàn tất.
class CheckoutPage {
  constructor(page) {
    this.page = page;
    // Bước 1: nhập thông tin
    this.firstName = page.locator('#first-name');
    this.lastName = page.locator('#last-name');
    this.postalCode = page.locator('#postal-code');
    this.continueButton = page.locator('[data-test="continue"]');
    // Bước 2: xác nhận
    this.finishButton = page.locator('[data-test="finish"]');
    // Hoàn tất
    this.completeHeader = page.locator('.complete-header');
  }

  async fillInformation(firstName, lastName, postalCode) {
    await this.firstName.fill(firstName);
    await this.lastName.fill(lastName);
    await this.postalCode.fill(postalCode);
    await this.continueButton.click();
  }

  async finish() {
    await this.finishButton.click();
  }
}

module.exports = { CheckoutPage };
