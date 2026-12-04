# Danh mục test case

> Sinh tự động bằng `npm run evidence` từ file test, `scripts/catalogue.mjs` và lần chạy gần nhất (2026-12-04 12:32 UTC).

Tổng: **74** test case, 39 positive và 35 negative. Kết quả: **74 đạt, 0 rớt**.

| Kỹ thuật thiết kế | Số test case |
|---|---|
| Kịch bản sử dụng | 22 |
| Phân hoạch tương đương | 21 |
| Giá trị biên | 12 |
| Đoán lỗi | 9 |
| Chuyển trạng thái | 8 |
| Bảng quyết định | 2 |

**Tiền điều kiện chung.** Trước mỗi test case, dữ liệu được đưa về trạng thái gốc bằng `POST /api/test/reset` (12 sản phẩm, 3 tài khoản, không có đơn hàng), nên các test case không phụ thuộc nhau.

**Cột "Điểm kiểm chứng"** liệt kê những gì test đã assert và chụp lại làm evidence, theo thứ tự.

## AUTH · Đăng nhập, đăng xuất (US01)

| Mã | Test case | Kỹ thuật | Loại | Ưu tiên | Điểm kiểm chứng | Kết quả |
|---|---|---|---|---|---|---|
| AUTH-01<br>(ATS7) | Sign in with a valid customer account | Kịch bản sử dụng | Positive | High | 1. login page is shown<br>2. valid credentials entered<br>3. signed in and greeted by name | ✅ Pass |
| AUTH-02<br>(ATS8) | Sign in is rejected when the password is wrong | Phân hoạch tương đương | Negative | High | 1. error message is shown | ✅ Pass |
| AUTH-03<br>(ATS8b) | Sign in is rejected for an unknown username | Phân hoạch tương đương | Negative | High | 1. same message as wrong password | ✅ Pass |
| AUTH-04 | A locked account cannot sign in | Chuyển trạng thái | Negative | High | 1. locked account message | ✅ Pass |
| AUTH-05 | Empty username and password show required-field errors | Phân hoạch tương đương | Negative | Medium | 1. username is required<br>2. password is required | ✅ Pass |
| AUTH-06 | A protected page sends a visitor to sign in, then back | Kịch bản sử dụng | Positive | High | 1. asked to sign in first<br>2. returned to the page requested | ✅ Pass |
| AUTH-07 | Sign out ends the session | Chuyển trạng thái | Positive | High | 1. signed in before signing out<br>2. orders page is protected again | ✅ Pass |
| AUTH-08 | The password can be shown and hidden | Kịch bản sử dụng | Positive | Low | 1. password is masked by default<br>2. password is readable after toggling | ✅ Pass |
| AUTH-09 | Three failed attempts lock the account | Chuyển trạng thái | Negative | High | 1. attempt 1 is rejected<br>2. attempt 3 locks the account<br>3. correct password no longer works | ✅ Pass |

## REG · Đăng ký tài khoản (US05)

| Mã | Test case | Kỹ thuật | Loại | Ưu tiên | Điểm kiểm chứng | Kết quả |
|---|---|---|---|---|---|---|
| REG-01 | Register with valid data, then sign in with the new account | Kịch bản sử dụng | Positive | High | 1. valid registration form<br>2. account created<br>3. new account can sign in | ✅ Pass |
| REG-02 | An email without a domain is rejected | Phân hoạch tương đương | Negative | Medium | 1. invalid email message | ✅ Pass |
| REG-03 | A 7-character password is rejected (just below the minimum) | Giá trị biên | Negative | High | 1. 7 characters is too short | ✅ Pass |
| REG-04 | An 8-character password is accepted (exactly the minimum) | Giá trị biên | Positive | High | 1. 8 characters entered<br>2. 8 characters is accepted | ✅ Pass |
| REG-05 | A password with no digit is rejected | Phân hoạch tương đương | Negative | Medium | 1. letters only is rejected | ✅ Pass |
| REG-06 | Password and confirmation must match | Phân hoạch tương đương | Negative | Medium | 1. mismatch message | ✅ Pass |
| REG-07 | A username that already exists is rejected | Đoán lỗi | Negative | Medium | 1. duplicate username message | ✅ Pass |

## CAT · Xem, tìm, lọc sản phẩm (US02)

| Mã | Test case | Kỹ thuật | Loại | Ưu tiên | Điểm kiểm chứng | Kết quả |
|---|---|---|---|---|---|---|
| CAT-01<br>(ATS9) | The catalogue lists all 12 products | Kịch bản sử dụng | Positive | High | 1. 12 products counted<br>2. card shows name and price | ✅ Pass |
| CAT-02 | Searching by keyword returns only matching products | Phân hoạch tương đương | Positive | High | 1. 2 results for keyboard<br>2. every result contains the keyword | ✅ Pass |
| CAT-03 | A search with no match shows an empty state that can be cleared | Phân hoạch tương đương | Negative | Medium | 1. empty state is shown<br>2. full list is back after clearing | ✅ Pass |
| CAT-04 | Filtering by category shows only that category | Phân hoạch tương đương | Positive | Medium | 1. audio filter selected<br>2. 3 audio products only | ✅ Pass |
| CAT-05 | Sorting by price, low to high | Kịch bản sử dụng | Positive | Medium | 1. sort set to low to high<br>2. cheapest product first | ✅ Pass |
| CAT-06 | Sorting by price, high to low | Kịch bản sử dụng | Positive | Low | 1. most expensive product first | ✅ Pass |
| CAT-07 | The product page shows name, price, description and related items | Kịch bản sử dụng | Positive | High | 1. product name<br>2. product price<br>3. two related keyboards | ✅ Pass |
| CAT-08 | An out-of-stock product cannot be added to the cart | Giá trị biên | Negative | High | 1. no add button on the card<br>2. out of stock status<br>3. add button is disabled | ✅ Pass |
| CAT-09 | Quantity cannot go above what is left in stock | Giá trị biên | Negative | High | 1. 3 units left<br>2. plus is disabled at 3 | ✅ Pass |
| CAT-10 | An unknown product id shows a not-found page | Đoán lỗi | Negative | Low | 1. product not found | ✅ Pass |
| CAT-11 | A visitor who adds to cart is asked to sign in | Kịch bản sử dụng | Negative | Medium | 1. visitor clicks add to cart<br>2. redirected to sign in | ✅ Pass |

## CART · Giỏ hàng, mã giảm giá (US03)

| Mã | Test case | Kỹ thuật | Loại | Ưu tiên | Điểm kiểm chứng | Kết quả |
|---|---|---|---|---|---|---|
| CART-01<br>(ATS12) | Adding products updates the cart badge | Kịch bản sử dụng | Positive | High | 1. badge starts at 0<br>2. badge shows 1<br>3. badge shows 2 | ✅ Pass |
| CART-02 | Increasing quantity recalculates line total and order total | Kịch bản sử dụng | Positive | High | 1. one mouse costs 24 99<br>2. two cost 49 98<br>3. total includes 5 00 shipping | ✅ Pass |
| CART-03 | Quantity cannot go below 1 | Giá trị biên | Negative | Medium | 1. minus is disabled at 1 | ✅ Pass |
| CART-04 | Quantity cannot go above 10 per product | Giá trị biên | Negative | High | 1. plus is disabled at 10<br>2. an 11th unit is refused by the server | ✅ Pass |
| CART-05 | Removing the last item empties the cart | Kịch bản sử dụng | Positive | Medium | 1. item before removal<br>2. cart is empty | ✅ Pass |
| CART-06 | A valid coupon takes 10% off | Phân hoạch tương đương | Positive | High | 1. coupon accepted<br>2. 10 percent of 24 99<br>3. 24 99 2 50 5 00 | ✅ Pass |
| CART-07 | An unknown coupon code is rejected | Phân hoạch tương đương | Negative | Medium | 1. invalid coupon message<br>2. total is unchanged | ✅ Pass |
| CART-08 | An expired coupon is rejected | Phân hoạch tương đương | Negative | Medium | 1. expired coupon message | ✅ Pass |
| CART-09 | An empty cart shows guidance and a way back to the shop | Đoán lỗi | Positive | Low | 1. empty cart state | ✅ Pass |
| CART-10 | The cart survives a page reload | Đoán lỗi | Positive | Medium | 1. badge still 1 after reload<br>2. item still in the cart | ✅ Pass |

## SHIP · Quy tắc phí vận chuyển (US06)

| Mã | Test case | Kỹ thuật | Loại | Ưu tiên | Điểm kiểm chứng | Kết quả |
|---|---|---|---|---|---|---|
| SHIP-01 | An order of $99.98 pays $5.00 shipping (just below the threshold) | Giá trị biên | Positive | High | 1. subtotal 99 98<br>2. shipping is charged | ✅ Pass |
| SHIP-02 | An order of exactly $100.00 ships free (on the threshold) | Giá trị biên | Positive | High | 1. subtotal 100 00<br>2. shipping is free | ✅ Pass |
| SHIP-03 | A discount that drops the order below $100 brings shipping back | Bảng quyết định | Positive | High | 1. 10 00 discount<br>2. shipping charged on 90 00<br>3. 100 10 5 | ✅ Pass |
| SHIP-04 | The FREESHIP coupon removes shipping below the threshold | Bảng quyết định | Positive | Medium | 1. code is case insensitive<br>2. shipping waived | ✅ Pass |

## CHK · Thanh toán (US04)

| Mã | Test case | Kỹ thuật | Loại | Ưu tiên | Điểm kiểm chứng | Kết quả |
|---|---|---|---|---|---|---|
| CHK-01<br>(ATS15) | A customer can buy a product from catalogue to confirmation | Kịch bản sử dụng | Positive | High | 1. product added to cart<br>2. cart holds the product<br>3. total before paying<br>4. shipping details filled in<br>5. order confirmation<br>6. new order is pending | ✅ Pass |
| CHK-02 | Required shipping fields are validated | Phân hoạch tương đương | Negative | High | 1. full name required<br>2. address required | ✅ Pass |
| CHK-03 | A 9-digit phone number is rejected | Giá trị biên | Negative | Medium | 1. 9 digits is rejected | ✅ Pass |
| CHK-04 | An address shorter than 10 characters is rejected | Giá trị biên | Negative | Medium | 1. 9 characters is rejected | ✅ Pass |
| CHK-05 | Paying by card is recorded on the order | Phân hoạch tương đương | Positive | Medium | 1. card selected<br>2. order paid by card | ✅ Pass |
| CHK-06 | Checkout is blocked when the cart is empty | Đoán lỗi | Negative | Medium | 1. nothing to check out | ✅ Pass |
| CHK-07 | Buying the last units takes the product out of stock | Giá trị biên | Positive | High | 1. buying all 3 units<br>2. product is now out of stock | ✅ Pass |

## ORD · Lịch sử, huỷ đơn hàng (US07)

| Mã | Test case | Kỹ thuật | Loại | Ưu tiên | Điểm kiểm chứng | Kết quả |
|---|---|---|---|---|---|---|
| ORD-01 | A placed order appears in the order history | Kịch bản sử dụng | Positive | High | 1. order is listed<br>2. status pending<br>3. order detail lists the product | ✅ Pass |
| ORD-02 | A pending order can be cancelled and stock is returned | Chuyển trạng thái | Positive | High | 1. cancel is offered while pending<br>2. order is cancelled<br>3. 3 units are back in stock | ✅ Pass |
| ORD-03 | A confirmed order can no longer be cancelled by the customer | Chuyển trạng thái | Negative | High | 1. order is confirmed<br>2. cancel is not offered | ✅ Pass |
| ORD-04 | A customer cannot open another customer's order | Đoán lỗi | Negative | High | 1. access to the order is refused | ✅ Pass |
| ORD-05 | A customer with no orders sees an empty state | Đoán lỗi | Positive | Low | 1. empty order history | ✅ Pass |

## ACC · Hồ sơ cá nhân (US08)

| Mã | Test case | Kỹ thuật | Loại | Ưu tiên | Điểm kiểm chứng | Kết quả |
|---|---|---|---|---|---|---|
| ACC-01 | Updating the profile changes the name shown in the header | Kịch bản sử dụng | Positive | Medium | 1. new name and phone entered<br>2. profile saved<br>3. header shows the new name | ✅ Pass |
| ACC-02 | An invalid email is rejected | Phân hoạch tương đương | Negative | Low | 1. invalid email message | ✅ Pass |
| ACC-03 | A phone number that does not start with 0 is rejected | Phân hoạch tương đương | Negative | Low | 1. invalid phone message | ✅ Pass |

## ADM · Trang quản trị (US09)

| Mã | Test case | Kỹ thuật | Loại | Ưu tiên | Điểm kiểm chứng | Kết quả |
|---|---|---|---|---|---|---|
| ADM-01 | A customer is refused access to the admin area | Phân hoạch tương đương | Negative | High | 1. 403 for a customer | ✅ Pass |
| ADM-02 | The overview reflects orders placed in the shop | Kịch bản sử dụng | Positive | Medium | 1. one order counted<br>2. revenue equals the order total | ✅ Pass |
| ADM-03 | A new product appears in the shop | Kịch bản sử dụng | Positive | High | 1. new product form filled in<br>2. product created<br>3. product is on sale in the shop | ✅ Pass |
| ADM-04 | The product form rejects invalid values | Giá trị biên | Negative | High | 1. name required<br>2. price 0 is rejected<br>3. negative stock is rejected | ✅ Pass |
| ADM-05 | Editing a price changes it in the shop | Kịch bản sử dụng | Positive | Medium | 1. price changed to 19 99<br>2. admin table shows 19 99<br>3. shop shows 19 99 | ✅ Pass |
| ADM-06 | Deleting a product removes it from the shop | Kịch bản sử dụng | Positive | Medium | 1. delete asks for confirmation<br>2. product deleted<br>3. shop lists 11 products | ✅ Pass |
| ADM-07 | An order moves PENDING to CONFIRMED to SHIPPED to DELIVERED | Chuyển trạng thái | Positive | High | 1. starts as pending<br>2. confirmed<br>3. shipped<br>4. delivered is final | ✅ Pass |
| ADM-08 | Skipping a state is refused by the server | Chuyển trạng thái | Negative | High | 1. order is still pending | ✅ Pass |
| ADM-09 | Cancelling an order from the back office returns the stock | Chuyển trạng thái | Positive | Medium | 1. stock is 0 after the order<br>2. order cancelled by admin<br>3. stock is back to 3 | ✅ Pass |

## API · Hợp đồng API (US10)

| Mã | Test case | Kỹ thuật | Loại | Ưu tiên | Điểm kiểm chứng | Kết quả |
|---|---|---|---|---|---|---|
| API-01 | POST /api/auth/login returns 200, the user and a session cookie | Phân hoạch tương đương | Positive | High | `login-ok.json` | ✅ Pass |
| API-02 | POST /api/auth/login returns 401 for a wrong password | Phân hoạch tương đương | Negative | High | `login-wrong-password.json` | ✅ Pass |
| API-03 | GET /api/products returns 12 products with the agreed fields | Kịch bản sử dụng | Positive | Medium | `products.json` | ✅ Pass |
| API-04 | GET /api/cart returns 401 without a session | Phân hoạch tương đương | Negative | High | `cart-no-session.json` | ✅ Pass |
| API-05 | POST /api/orders returns 400 when the cart is empty | Đoán lỗi | Negative | Medium | `checkout-empty-cart.json` | ✅ Pass |
| API-06 | Admin endpoints return 403 to a customer | Phân hoạch tương đương | Negative | High | `admin-create-as-customer.json` | ✅ Pass |

## NAV · Điều hướng, giao diện (US11)

| Mã | Test case | Kỹ thuật | Loại | Ưu tiên | Điểm kiểm chứng | Kết quả |
|---|---|---|---|---|---|---|
| NAV-01 | An unknown address shows the 404 page | Đoán lỗi | Negative | Low | 1. 404 page | ✅ Pass |
| NAV-02 | On a phone the navigation collapses into a menu | Kịch bản sử dụng | Positive | Medium | 1. menu button on a 390px screen<br>2. menu is open | ✅ Pass |
| NAV-03 | A category on the home page opens the filtered catalogue | Kịch bản sử dụng | Positive | Low | 1. home page<br>2. 2 displays products | ✅ Pass |
