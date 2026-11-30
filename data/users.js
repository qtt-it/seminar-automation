// Dữ liệu test (test data) cho trang saucedemo.com.
// Đây là tài khoản demo công khai của Sauce Labs, không phải dữ liệu thật.
module.exports = {
  // Người dùng hợp lệ -> đăng nhập thành công
  standardUser: { username: 'standard_user', password: 'secret_sauce' },

  // Người dùng bị khóa -> đăng nhập thất bại (negative test)
  lockedUser: { username: 'locked_out_user', password: 'secret_sauce' },

  // Sai thông tin đăng nhập -> đăng nhập thất bại (negative test)
  invalidUser: { username: 'invalid_user', password: 'wrong_password' },

  // Thông tin điền khi thanh toán (checkout)
  checkoutInfo: { firstName: 'Minh', lastName: 'Vo', postalCode: '700000' },
};
