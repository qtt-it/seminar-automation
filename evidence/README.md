# Evidence kiểm thử

> File này do `npm run evidence` sinh ra từ lần chạy gần nhất. Không sửa tay.

Lần chạy: **2026-12-04 12:32 UTC** · electron 150.0.7871.250 · Cypress 16.5.0 · 74/74 đạt, 0 rớt · 136 ảnh chụp, 7 file JSON.

**Cách đọc một ảnh.** Khung đỏ bao đúng phần tử mà bước đó vừa kiểm chứng. Nhãn đỏ ghi mã test case và số bước. Dải đen dưới đáy ghi mã, bước, tên test case và thời điểm chụp. Ảnh do lệnh `cy.evidence()` trong test tự chụp, không ai chỉnh tay.

Xem dạng thư viện ảnh: mở [index.html](index.html) bằng trình duyệt.

## Tổng hợp

| Module | User story | Test case | Đạt | Ảnh evidence |
|---|---|---|---|---|
| AUTH · Đăng nhập, đăng xuất | US01 | 9 | 9/9 | 17 |
| REG · Đăng ký tài khoản | US05 | 7 | 7/7 | 10 |
| CAT · Xem, tìm, lọc sản phẩm | US02 | 11 | 11/11 | 22 |
| CART · Giỏ hàng, mã giảm giá | US03 | 10 | 10/10 | 20 |
| SHIP · Quy tắc phí vận chuyển | US06 | 4 | 4/4 | 9 |
| CHK · Thanh toán | US04 | 7 | 7/7 | 15 |
| ORD · Lịch sử, huỷ đơn hàng | US07 | 5 | 5/5 | 10 |
| ACC · Hồ sơ cá nhân | US08 | 3 | 3/3 | 5 |
| ADM · Trang quản trị | US09 | 9 | 9/9 | 24 |
| API · Hợp đồng API | US10 | 6 | 6/6 | 6 |
| NAV · Điều hướng, giao diện | US11 | 3 | 3/3 | 5 |
| **Tổng** | | **74** | **74/74** | **143** |

## AUTH · Đăng nhập, đăng xuất

| Mã | Test case | Kết quả | Evidence |
|---|---|---|---|
| AUTH-01 | Sign in with a valid customer account | ✅ Pass | [bước 1](AUTH/AUTH-01/01-login-page-is-shown.png) · [bước 2](AUTH/AUTH-01/02-valid-credentials-entered.png) · [bước 3](AUTH/AUTH-01/03-signed-in-and-greeted-by-name.png) |
| AUTH-02 | Sign in is rejected when the password is wrong | ✅ Pass | [bước 1](AUTH/AUTH-02/01-error-message-is-shown.png) |
| AUTH-03 | Sign in is rejected for an unknown username | ✅ Pass | [bước 1](AUTH/AUTH-03/01-same-message-as-wrong-password.png) |
| AUTH-04 | A locked account cannot sign in | ✅ Pass | [bước 1](AUTH/AUTH-04/01-locked-account-message.png) |
| AUTH-05 | Empty username and password show required-field errors | ✅ Pass | [bước 1](AUTH/AUTH-05/01-username-is-required.png) · [bước 2](AUTH/AUTH-05/02-password-is-required.png) |
| AUTH-06 | A protected page sends a visitor to sign in, then back | ✅ Pass | [bước 1](AUTH/AUTH-06/01-asked-to-sign-in-first.png) · [bước 2](AUTH/AUTH-06/02-returned-to-the-page-requested.png) |
| AUTH-07 | Sign out ends the session | ✅ Pass | [bước 1](AUTH/AUTH-07/01-signed-in-before-signing-out.png) · [bước 2](AUTH/AUTH-07/02-orders-page-is-protected-again.png) |
| AUTH-08 | The password can be shown and hidden | ✅ Pass | [bước 1](AUTH/AUTH-08/01-password-is-masked-by-default.png) · [bước 2](AUTH/AUTH-08/02-password-is-readable-after-toggling.png) |
| AUTH-09 | Three failed attempts lock the account | ✅ Pass | [bước 1](AUTH/AUTH-09/01-attempt-1-is-rejected.png) · [bước 2](AUTH/AUTH-09/02-attempt-3-locks-the-account.png) · [bước 3](AUTH/AUTH-09/03-correct-password-no-longer-works.png) |

## REG · Đăng ký tài khoản

| Mã | Test case | Kết quả | Evidence |
|---|---|---|---|
| REG-01 | Register with valid data, then sign in with the new account | ✅ Pass | [bước 1](REG/REG-01/01-valid-registration-form.png) · [bước 2](REG/REG-01/02-account-created.png) · [bước 3](REG/REG-01/03-new-account-can-sign-in.png) |
| REG-02 | An email without a domain is rejected | ✅ Pass | [bước 1](REG/REG-02/01-invalid-email-message.png) |
| REG-03 | A 7-character password is rejected (just below the minimum) | ✅ Pass | [bước 1](REG/REG-03/01-7-characters-is-too-short.png) |
| REG-04 | An 8-character password is accepted (exactly the minimum) | ✅ Pass | [bước 1](REG/REG-04/01-8-characters-entered.png) · [bước 2](REG/REG-04/02-8-characters-is-accepted.png) |
| REG-05 | A password with no digit is rejected | ✅ Pass | [bước 1](REG/REG-05/01-letters-only-is-rejected.png) |
| REG-06 | Password and confirmation must match | ✅ Pass | [bước 1](REG/REG-06/01-mismatch-message.png) |
| REG-07 | A username that already exists is rejected | ✅ Pass | [bước 1](REG/REG-07/01-duplicate-username-message.png) |

## CAT · Xem, tìm, lọc sản phẩm

| Mã | Test case | Kết quả | Evidence |
|---|---|---|---|
| CAT-01 | The catalogue lists all 12 products | ✅ Pass | [bước 1](CAT/CAT-01/01-12-products-counted.png) · [bước 2](CAT/CAT-01/02-card-shows-name-and-price.png) |
| CAT-02 | Searching by keyword returns only matching products | ✅ Pass | [bước 1](CAT/CAT-02/01-2-results-for-keyboard.png) · [bước 2](CAT/CAT-02/02-every-result-contains-the-keyword.png) |
| CAT-03 | A search with no match shows an empty state that can be cleared | ✅ Pass | [bước 1](CAT/CAT-03/01-empty-state-is-shown.png) · [bước 2](CAT/CAT-03/02-full-list-is-back-after-clearing.png) |
| CAT-04 | Filtering by category shows only that category | ✅ Pass | [bước 1](CAT/CAT-04/01-audio-filter-selected.png) · [bước 2](CAT/CAT-04/02-3-audio-products-only.png) |
| CAT-05 | Sorting by price, low to high | ✅ Pass | [bước 1](CAT/CAT-05/01-sort-set-to-low-to-high.png) · [bước 2](CAT/CAT-05/02-cheapest-product-first.png) |
| CAT-06 | Sorting by price, high to low | ✅ Pass | [bước 1](CAT/CAT-06/01-most-expensive-product-first.png) |
| CAT-07 | The product page shows name, price, description and related items | ✅ Pass | [bước 1](CAT/CAT-07/01-product-name.png) · [bước 2](CAT/CAT-07/02-product-price.png) · [bước 3](CAT/CAT-07/03-two-related-keyboards.png) |
| CAT-08 | An out-of-stock product cannot be added to the cart | ✅ Pass | [bước 1](CAT/CAT-08/01-no-add-button-on-the-card.png) · [bước 2](CAT/CAT-08/02-out-of-stock-status.png) · [bước 3](CAT/CAT-08/03-add-button-is-disabled.png) |
| CAT-09 | Quantity cannot go above what is left in stock | ✅ Pass | [bước 1](CAT/CAT-09/01-3-units-left.png) · [bước 2](CAT/CAT-09/02-plus-is-disabled-at-3.png) |
| CAT-10 | An unknown product id shows a not-found page | ✅ Pass | [bước 1](CAT/CAT-10/01-product-not-found.png) |
| CAT-11 | A visitor who adds to cart is asked to sign in | ✅ Pass | [bước 1](CAT/CAT-11/01-visitor-clicks-add-to-cart.png) · [bước 2](CAT/CAT-11/02-redirected-to-sign-in.png) |

## CART · Giỏ hàng, mã giảm giá

| Mã | Test case | Kết quả | Evidence |
|---|---|---|---|
| CART-01 | Adding products updates the cart badge | ✅ Pass | [bước 1](CART/CART-01/01-badge-starts-at-0.png) · [bước 2](CART/CART-01/02-badge-shows-1.png) · [bước 3](CART/CART-01/03-badge-shows-2.png) |
| CART-02 | Increasing quantity recalculates line total and order total | ✅ Pass | [bước 1](CART/CART-02/01-one-mouse-costs-24-99.png) · [bước 2](CART/CART-02/02-two-cost-49-98.png) · [bước 3](CART/CART-02/03-total-includes-5-00-shipping.png) |
| CART-03 | Quantity cannot go below 1 | ✅ Pass | [bước 1](CART/CART-03/01-minus-is-disabled-at-1.png) |
| CART-04 | Quantity cannot go above 10 per product | ✅ Pass | [bước 1](CART/CART-04/01-plus-is-disabled-at-10.png) · [bước 2](CART/CART-04/02-an-11th-unit-is-refused-by-the-server.png) |
| CART-05 | Removing the last item empties the cart | ✅ Pass | [bước 1](CART/CART-05/01-item-before-removal.png) · [bước 2](CART/CART-05/02-cart-is-empty.png) |
| CART-06 | A valid coupon takes 10% off | ✅ Pass | [bước 1](CART/CART-06/01-coupon-accepted.png) · [bước 2](CART/CART-06/02-10-percent-of-24-99.png) · [bước 3](CART/CART-06/03-24-99-2-50-5-00.png) |
| CART-07 | An unknown coupon code is rejected | ✅ Pass | [bước 1](CART/CART-07/01-invalid-coupon-message.png) · [bước 2](CART/CART-07/02-total-is-unchanged.png) |
| CART-08 | An expired coupon is rejected | ✅ Pass | [bước 1](CART/CART-08/01-expired-coupon-message.png) |
| CART-09 | An empty cart shows guidance and a way back to the shop | ✅ Pass | [bước 1](CART/CART-09/01-empty-cart-state.png) |
| CART-10 | The cart survives a page reload | ✅ Pass | [bước 1](CART/CART-10/01-badge-still-1-after-reload.png) · [bước 2](CART/CART-10/02-item-still-in-the-cart.png) |

## SHIP · Quy tắc phí vận chuyển

| Mã | Test case | Kết quả | Evidence |
|---|---|---|---|
| SHIP-01 | An order of $99.98 pays $5.00 shipping (just below the threshold) | ✅ Pass | [bước 1](SHIP/SHIP-01/01-subtotal-99-98.png) · [bước 2](SHIP/SHIP-01/02-shipping-is-charged.png) |
| SHIP-02 | An order of exactly $100.00 ships free (on the threshold) | ✅ Pass | [bước 1](SHIP/SHIP-02/01-subtotal-100-00.png) · [bước 2](SHIP/SHIP-02/02-shipping-is-free.png) |
| SHIP-03 | A discount that drops the order below $100 brings shipping back | ✅ Pass | [bước 1](SHIP/SHIP-03/01-10-00-discount.png) · [bước 2](SHIP/SHIP-03/02-shipping-charged-on-90-00.png) · [bước 3](SHIP/SHIP-03/03-100-10-5.png) |
| SHIP-04 | The FREESHIP coupon removes shipping below the threshold | ✅ Pass | [bước 1](SHIP/SHIP-04/01-code-is-case-insensitive.png) · [bước 2](SHIP/SHIP-04/02-shipping-waived.png) |

## CHK · Thanh toán

| Mã | Test case | Kết quả | Evidence |
|---|---|---|---|
| CHK-01 | A customer can buy a product from catalogue to confirmation | ✅ Pass | [bước 1](CHK/CHK-01/01-product-added-to-cart.png) · [bước 2](CHK/CHK-01/02-cart-holds-the-product.png) · [bước 3](CHK/CHK-01/03-total-before-paying.png) · [bước 4](CHK/CHK-01/04-shipping-details-filled-in.png) · [bước 5](CHK/CHK-01/05-order-confirmation.png) · [bước 6](CHK/CHK-01/06-new-order-is-pending.png) |
| CHK-02 | Required shipping fields are validated | ✅ Pass | [bước 1](CHK/CHK-02/01-full-name-required.png) · [bước 2](CHK/CHK-02/02-address-required.png) |
| CHK-03 | A 9-digit phone number is rejected | ✅ Pass | [bước 1](CHK/CHK-03/01-9-digits-is-rejected.png) |
| CHK-04 | An address shorter than 10 characters is rejected | ✅ Pass | [bước 1](CHK/CHK-04/01-9-characters-is-rejected.png) |
| CHK-05 | Paying by card is recorded on the order | ✅ Pass | [bước 1](CHK/CHK-05/01-card-selected.png) · [bước 2](CHK/CHK-05/02-order-paid-by-card.png) |
| CHK-06 | Checkout is blocked when the cart is empty | ✅ Pass | [bước 1](CHK/CHK-06/01-nothing-to-check-out.png) |
| CHK-07 | Buying the last units takes the product out of stock | ✅ Pass | [bước 1](CHK/CHK-07/01-buying-all-3-units.png) · [bước 2](CHK/CHK-07/02-product-is-now-out-of-stock.png) |

## ORD · Lịch sử, huỷ đơn hàng

| Mã | Test case | Kết quả | Evidence |
|---|---|---|---|
| ORD-01 | A placed order appears in the order history | ✅ Pass | [bước 1](ORD/ORD-01/01-order-is-listed.png) · [bước 2](ORD/ORD-01/02-status-pending.png) · [bước 3](ORD/ORD-01/03-order-detail-lists-the-product.png) |
| ORD-02 | A pending order can be cancelled and stock is returned | ✅ Pass | [bước 1](ORD/ORD-02/01-cancel-is-offered-while-pending.png) · [bước 2](ORD/ORD-02/02-order-is-cancelled.png) · [bước 3](ORD/ORD-02/03-3-units-are-back-in-stock.png) |
| ORD-03 | A confirmed order can no longer be cancelled by the customer | ✅ Pass | [bước 1](ORD/ORD-03/01-order-is-confirmed.png) · [bước 2](ORD/ORD-03/02-cancel-is-not-offered.png) |
| ORD-04 | A customer cannot open another customer's order | ✅ Pass | [bước 1](ORD/ORD-04/01-access-to-the-order-is-refused.png) |
| ORD-05 | A customer with no orders sees an empty state | ✅ Pass | [bước 1](ORD/ORD-05/01-empty-order-history.png) |

## ACC · Hồ sơ cá nhân

| Mã | Test case | Kết quả | Evidence |
|---|---|---|---|
| ACC-01 | Updating the profile changes the name shown in the header | ✅ Pass | [bước 1](ACC/ACC-01/01-new-name-and-phone-entered.png) · [bước 2](ACC/ACC-01/02-profile-saved.png) · [bước 3](ACC/ACC-01/03-header-shows-the-new-name.png) |
| ACC-02 | An invalid email is rejected | ✅ Pass | [bước 1](ACC/ACC-02/01-invalid-email-message.png) |
| ACC-03 | A phone number that does not start with 0 is rejected | ✅ Pass | [bước 1](ACC/ACC-03/01-invalid-phone-message.png) |

## ADM · Trang quản trị

| Mã | Test case | Kết quả | Evidence |
|---|---|---|---|
| ADM-01 | A customer is refused access to the admin area | ✅ Pass | [bước 1](ADM/ADM-01/01-403-for-a-customer.png) |
| ADM-02 | The overview reflects orders placed in the shop | ✅ Pass | [bước 1](ADM/ADM-02/01-one-order-counted.png) · [bước 2](ADM/ADM-02/02-revenue-equals-the-order-total.png) |
| ADM-03 | A new product appears in the shop | ✅ Pass | [bước 1](ADM/ADM-03/01-new-product-form-filled-in.png) · [bước 2](ADM/ADM-03/02-product-created.png) · [bước 3](ADM/ADM-03/03-product-is-on-sale-in-the-shop.png) |
| ADM-04 | The product form rejects invalid values | ✅ Pass | [bước 1](ADM/ADM-04/01-name-required.png) · [bước 2](ADM/ADM-04/02-price-0-is-rejected.png) · [bước 3](ADM/ADM-04/03-negative-stock-is-rejected.png) |
| ADM-05 | Editing a price changes it in the shop | ✅ Pass | [bước 1](ADM/ADM-05/01-price-changed-to-19-99.png) · [bước 2](ADM/ADM-05/02-admin-table-shows-19-99.png) · [bước 3](ADM/ADM-05/03-shop-shows-19-99.png) |
| ADM-06 | Deleting a product removes it from the shop | ✅ Pass | [bước 1](ADM/ADM-06/01-delete-asks-for-confirmation.png) · [bước 2](ADM/ADM-06/02-product-deleted.png) · [bước 3](ADM/ADM-06/03-shop-lists-11-products.png) |
| ADM-07 | An order moves PENDING to CONFIRMED to SHIPPED to DELIVERED | ✅ Pass | [bước 1](ADM/ADM-07/01-starts-as-pending.png) · [bước 2](ADM/ADM-07/02-confirmed.png) · [bước 3](ADM/ADM-07/03-shipped.png) · [bước 4](ADM/ADM-07/04-delivered-is-final.png) |
| ADM-08 | Skipping a state is refused by the server | ✅ Pass | [bước 1](ADM/ADM-08/01-order-is-still-pending.png) · [json](ADM/ADM-08/pending-to-delivered-refused.json) |
| ADM-09 | Cancelling an order from the back office returns the stock | ✅ Pass | [bước 1](ADM/ADM-09/01-stock-is-0-after-the-order.png) · [bước 2](ADM/ADM-09/02-order-cancelled-by-admin.png) · [bước 3](ADM/ADM-09/03-stock-is-back-to-3.png) |

## API · Hợp đồng API

| Mã | Test case | Kết quả | Evidence |
|---|---|---|---|
| API-01 | POST /api/auth/login returns 200, the user and a session cookie | ✅ Pass | [json](API/API-01/login-ok.json) |
| API-02 | POST /api/auth/login returns 401 for a wrong password | ✅ Pass | [json](API/API-02/login-wrong-password.json) |
| API-03 | GET /api/products returns 12 products with the agreed fields | ✅ Pass | [json](API/API-03/products.json) |
| API-04 | GET /api/cart returns 401 without a session | ✅ Pass | [json](API/API-04/cart-no-session.json) |
| API-05 | POST /api/orders returns 400 when the cart is empty | ✅ Pass | [json](API/API-05/checkout-empty-cart.json) |
| API-06 | Admin endpoints return 403 to a customer | ✅ Pass | [json](API/API-06/admin-create-as-customer.json) |

## NAV · Điều hướng, giao diện

| Mã | Test case | Kết quả | Evidence |
|---|---|---|---|
| NAV-01 | An unknown address shows the 404 page | ✅ Pass | [bước 1](NAV/NAV-01/01-404-page.png) |
| NAV-02 | On a phone the navigation collapses into a menu | ✅ Pass | [bước 1](NAV/NAV-02/01-menu-button-on-a-390px-screen.png) · [bước 2](NAV/NAV-02/02-menu-is-open.png) |
| NAV-03 | A category on the home page opens the filtered catalogue | ✅ Pass | [bước 1](NAV/NAV-03/01-home-page.png) · [bước 2](NAV/NAV-03/02-2-displays-products.png) |
