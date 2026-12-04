# Ma trận truy vết

> Sinh tự động bằng `npm run evidence`. Lần chạy: 2026-12-04 12:32 UTC.

Mỗi dòng nối một yêu cầu (user story) với test case, file test tự động, thư mục evidence và kết quả. Cột Jira để trống nghĩa là issue chưa được tạo; import `docs/jira-import.csv` để tạo.

| User story | Jira | Test case | Mã cũ | File test | Evidence | Kết quả |
|---|---|---|---|---|---|---|
| US01 Sign in and sign out | SEM-6 | AUTH-01 Sign in with a valid customer account | ATS7 | `cypress/e2e/01-auth.cy.ts` | [3 file](../evidence/AUTH/AUTH-01/) | ✅ Pass |
| US01 Sign in and sign out | SEM-7 | AUTH-02 Sign in is rejected when the password is wrong | ATS8 | `cypress/e2e/01-auth.cy.ts` | [1 file](../evidence/AUTH/AUTH-02/) | ✅ Pass |
| US01 Sign in and sign out | SEM-8 | AUTH-03 Sign in is rejected for an unknown username | ATS8b | `cypress/e2e/01-auth.cy.ts` | [1 file](../evidence/AUTH/AUTH-03/) | ✅ Pass |
| US01 Sign in and sign out | SEM-2 | AUTH-04 A locked account cannot sign in | - | `cypress/e2e/01-auth.cy.ts` | [1 file](../evidence/AUTH/AUTH-04/) | ✅ Pass |
| US01 Sign in and sign out | SEM-2 | AUTH-05 Empty username and password show required-field errors | - | `cypress/e2e/01-auth.cy.ts` | [2 file](../evidence/AUTH/AUTH-05/) | ✅ Pass |
| US01 Sign in and sign out | SEM-2 | AUTH-06 A protected page sends a visitor to sign in, then back | - | `cypress/e2e/01-auth.cy.ts` | [2 file](../evidence/AUTH/AUTH-06/) | ✅ Pass |
| US01 Sign in and sign out | SEM-2 | AUTH-07 Sign out ends the session | - | `cypress/e2e/01-auth.cy.ts` | [2 file](../evidence/AUTH/AUTH-07/) | ✅ Pass |
| US01 Sign in and sign out | SEM-2 | AUTH-08 The password can be shown and hidden | - | `cypress/e2e/01-auth.cy.ts` | [2 file](../evidence/AUTH/AUTH-08/) | ✅ Pass |
| US01 Sign in and sign out | SEM-2 | AUTH-09 Three failed attempts lock the account | - | `cypress/e2e/01-auth.cy.ts` | [3 file](../evidence/AUTH/AUTH-09/) | ✅ Pass |
| US05 Create an account | - | REG-01 Register with valid data, then sign in with the new account | - | `cypress/e2e/02-register.cy.ts` | [3 file](../evidence/REG/REG-01/) | ✅ Pass |
| US05 Create an account | - | REG-02 An email without a domain is rejected | - | `cypress/e2e/02-register.cy.ts` | [1 file](../evidence/REG/REG-02/) | ✅ Pass |
| US05 Create an account | - | REG-03 A 7-character password is rejected (just below the minimum) | - | `cypress/e2e/02-register.cy.ts` | [1 file](../evidence/REG/REG-03/) | ✅ Pass |
| US05 Create an account | - | REG-04 An 8-character password is accepted (exactly the minimum) | - | `cypress/e2e/02-register.cy.ts` | [2 file](../evidence/REG/REG-04/) | ✅ Pass |
| US05 Create an account | - | REG-05 A password with no digit is rejected | - | `cypress/e2e/02-register.cy.ts` | [1 file](../evidence/REG/REG-05/) | ✅ Pass |
| US05 Create an account | - | REG-06 Password and confirmation must match | - | `cypress/e2e/02-register.cy.ts` | [1 file](../evidence/REG/REG-06/) | ✅ Pass |
| US05 Create an account | - | REG-07 A username that already exists is rejected | - | `cypress/e2e/02-register.cy.ts` | [1 file](../evidence/REG/REG-07/) | ✅ Pass |
| US02 Browse the catalogue | SEM-9 | CAT-01 The catalogue lists all 12 products | ATS9 | `cypress/e2e/03-catalogue.cy.ts` | [2 file](../evidence/CAT/CAT-01/) | ✅ Pass |
| US02 Browse the catalogue | SEM-3 | CAT-02 Searching by keyword returns only matching products | - | `cypress/e2e/03-catalogue.cy.ts` | [2 file](../evidence/CAT/CAT-02/) | ✅ Pass |
| US02 Browse the catalogue | SEM-3 | CAT-03 A search with no match shows an empty state that can be cleared | - | `cypress/e2e/03-catalogue.cy.ts` | [2 file](../evidence/CAT/CAT-03/) | ✅ Pass |
| US02 Browse the catalogue | SEM-3 | CAT-04 Filtering by category shows only that category | - | `cypress/e2e/03-catalogue.cy.ts` | [2 file](../evidence/CAT/CAT-04/) | ✅ Pass |
| US02 Browse the catalogue | SEM-3 | CAT-05 Sorting by price, low to high | - | `cypress/e2e/03-catalogue.cy.ts` | [2 file](../evidence/CAT/CAT-05/) | ✅ Pass |
| US02 Browse the catalogue | SEM-3 | CAT-06 Sorting by price, high to low | - | `cypress/e2e/03-catalogue.cy.ts` | [1 file](../evidence/CAT/CAT-06/) | ✅ Pass |
| US02 Browse the catalogue | SEM-3 | CAT-07 The product page shows name, price, description and related items | - | `cypress/e2e/03-catalogue.cy.ts` | [3 file](../evidence/CAT/CAT-07/) | ✅ Pass |
| US02 Browse the catalogue | SEM-3 | CAT-08 An out-of-stock product cannot be added to the cart | - | `cypress/e2e/03-catalogue.cy.ts` | [3 file](../evidence/CAT/CAT-08/) | ✅ Pass |
| US02 Browse the catalogue | SEM-3 | CAT-09 Quantity cannot go above what is left in stock | - | `cypress/e2e/03-catalogue.cy.ts` | [2 file](../evidence/CAT/CAT-09/) | ✅ Pass |
| US02 Browse the catalogue | SEM-3 | CAT-10 An unknown product id shows a not-found page | - | `cypress/e2e/03-catalogue.cy.ts` | [1 file](../evidence/CAT/CAT-10/) | ✅ Pass |
| US02 Browse the catalogue | SEM-3 | CAT-11 A visitor who adds to cart is asked to sign in | - | `cypress/e2e/03-catalogue.cy.ts` | [2 file](../evidence/CAT/CAT-11/) | ✅ Pass |
| US03 Shopping cart | SEM-10 | CART-01 Adding products updates the cart badge | ATS12 | `cypress/e2e/04-cart.cy.ts` | [3 file](../evidence/CART/CART-01/) | ✅ Pass |
| US03 Shopping cart | SEM-4 | CART-02 Increasing quantity recalculates line total and order total | - | `cypress/e2e/04-cart.cy.ts` | [3 file](../evidence/CART/CART-02/) | ✅ Pass |
| US03 Shopping cart | SEM-4 | CART-03 Quantity cannot go below 1 | - | `cypress/e2e/04-cart.cy.ts` | [1 file](../evidence/CART/CART-03/) | ✅ Pass |
| US03 Shopping cart | SEM-4 | CART-04 Quantity cannot go above 10 per product | - | `cypress/e2e/04-cart.cy.ts` | [2 file](../evidence/CART/CART-04/) | ✅ Pass |
| US03 Shopping cart | SEM-4 | CART-05 Removing the last item empties the cart | - | `cypress/e2e/04-cart.cy.ts` | [2 file](../evidence/CART/CART-05/) | ✅ Pass |
| US03 Shopping cart | SEM-4 | CART-06 A valid coupon takes 10% off | - | `cypress/e2e/04-cart.cy.ts` | [3 file](../evidence/CART/CART-06/) | ✅ Pass |
| US03 Shopping cart | SEM-4 | CART-07 An unknown coupon code is rejected | - | `cypress/e2e/04-cart.cy.ts` | [2 file](../evidence/CART/CART-07/) | ✅ Pass |
| US03 Shopping cart | SEM-4 | CART-08 An expired coupon is rejected | - | `cypress/e2e/04-cart.cy.ts` | [1 file](../evidence/CART/CART-08/) | ✅ Pass |
| US03 Shopping cart | SEM-4 | CART-09 An empty cart shows guidance and a way back to the shop | - | `cypress/e2e/04-cart.cy.ts` | [1 file](../evidence/CART/CART-09/) | ✅ Pass |
| US03 Shopping cart | SEM-4 | CART-10 The cart survives a page reload | - | `cypress/e2e/04-cart.cy.ts` | [2 file](../evidence/CART/CART-10/) | ✅ Pass |
| US06 Shipping fee rules | - | SHIP-01 An order of $99.98 pays $5.00 shipping (just below the threshold) | - | `cypress/e2e/04-cart.cy.ts` | [2 file](../evidence/SHIP/SHIP-01/) | ✅ Pass |
| US06 Shipping fee rules | - | SHIP-02 An order of exactly $100.00 ships free (on the threshold) | - | `cypress/e2e/04-cart.cy.ts` | [2 file](../evidence/SHIP/SHIP-02/) | ✅ Pass |
| US06 Shipping fee rules | - | SHIP-03 A discount that drops the order below $100 brings shipping back | - | `cypress/e2e/04-cart.cy.ts` | [3 file](../evidence/SHIP/SHIP-03/) | ✅ Pass |
| US06 Shipping fee rules | - | SHIP-04 The FREESHIP coupon removes shipping below the threshold | - | `cypress/e2e/04-cart.cy.ts` | [2 file](../evidence/SHIP/SHIP-04/) | ✅ Pass |
| US04 Checkout | SEM-11 | CHK-01 A customer can buy a product from catalogue to confirmation | ATS15 | `cypress/e2e/05-checkout.cy.ts` | [6 file](../evidence/CHK/CHK-01/) | ✅ Pass |
| US04 Checkout | SEM-5 | CHK-02 Required shipping fields are validated | - | `cypress/e2e/05-checkout.cy.ts` | [2 file](../evidence/CHK/CHK-02/) | ✅ Pass |
| US04 Checkout | SEM-5 | CHK-03 A 9-digit phone number is rejected | - | `cypress/e2e/05-checkout.cy.ts` | [1 file](../evidence/CHK/CHK-03/) | ✅ Pass |
| US04 Checkout | SEM-5 | CHK-04 An address shorter than 10 characters is rejected | - | `cypress/e2e/05-checkout.cy.ts` | [1 file](../evidence/CHK/CHK-04/) | ✅ Pass |
| US04 Checkout | SEM-5 | CHK-05 Paying by card is recorded on the order | - | `cypress/e2e/05-checkout.cy.ts` | [2 file](../evidence/CHK/CHK-05/) | ✅ Pass |
| US04 Checkout | SEM-5 | CHK-06 Checkout is blocked when the cart is empty | - | `cypress/e2e/05-checkout.cy.ts` | [1 file](../evidence/CHK/CHK-06/) | ✅ Pass |
| US04 Checkout | SEM-5 | CHK-07 Buying the last units takes the product out of stock | - | `cypress/e2e/05-checkout.cy.ts` | [2 file](../evidence/CHK/CHK-07/) | ✅ Pass |
| US07 Order history and cancellation | - | ORD-01 A placed order appears in the order history | - | `cypress/e2e/06-orders.cy.ts` | [3 file](../evidence/ORD/ORD-01/) | ✅ Pass |
| US07 Order history and cancellation | - | ORD-02 A pending order can be cancelled and stock is returned | - | `cypress/e2e/06-orders.cy.ts` | [3 file](../evidence/ORD/ORD-02/) | ✅ Pass |
| US07 Order history and cancellation | - | ORD-03 A confirmed order can no longer be cancelled by the customer | - | `cypress/e2e/06-orders.cy.ts` | [2 file](../evidence/ORD/ORD-03/) | ✅ Pass |
| US07 Order history and cancellation | - | ORD-04 A customer cannot open another customer's order | - | `cypress/e2e/06-orders.cy.ts` | [1 file](../evidence/ORD/ORD-04/) | ✅ Pass |
| US07 Order history and cancellation | - | ORD-05 A customer with no orders sees an empty state | - | `cypress/e2e/06-orders.cy.ts` | [1 file](../evidence/ORD/ORD-05/) | ✅ Pass |
| US08 Profile | - | ACC-01 Updating the profile changes the name shown in the header | - | `cypress/e2e/06-orders.cy.ts` | [3 file](../evidence/ACC/ACC-01/) | ✅ Pass |
| US08 Profile | - | ACC-02 An invalid email is rejected | - | `cypress/e2e/06-orders.cy.ts` | [1 file](../evidence/ACC/ACC-02/) | ✅ Pass |
| US08 Profile | - | ACC-03 A phone number that does not start with 0 is rejected | - | `cypress/e2e/06-orders.cy.ts` | [1 file](../evidence/ACC/ACC-03/) | ✅ Pass |
| US09 Back office | - | ADM-01 A customer is refused access to the admin area | - | `cypress/e2e/07-admin.cy.ts` | [1 file](../evidence/ADM/ADM-01/) | ✅ Pass |
| US09 Back office | - | ADM-02 The overview reflects orders placed in the shop | - | `cypress/e2e/07-admin.cy.ts` | [2 file](../evidence/ADM/ADM-02/) | ✅ Pass |
| US09 Back office | - | ADM-03 A new product appears in the shop | - | `cypress/e2e/07-admin.cy.ts` | [3 file](../evidence/ADM/ADM-03/) | ✅ Pass |
| US09 Back office | - | ADM-04 The product form rejects invalid values | - | `cypress/e2e/07-admin.cy.ts` | [3 file](../evidence/ADM/ADM-04/) | ✅ Pass |
| US09 Back office | - | ADM-05 Editing a price changes it in the shop | - | `cypress/e2e/07-admin.cy.ts` | [3 file](../evidence/ADM/ADM-05/) | ✅ Pass |
| US09 Back office | - | ADM-06 Deleting a product removes it from the shop | - | `cypress/e2e/07-admin.cy.ts` | [3 file](../evidence/ADM/ADM-06/) | ✅ Pass |
| US09 Back office | - | ADM-07 An order moves PENDING to CONFIRMED to SHIPPED to DELIVERED | - | `cypress/e2e/07-admin.cy.ts` | [4 file](../evidence/ADM/ADM-07/) | ✅ Pass |
| US09 Back office | - | ADM-08 Skipping a state is refused by the server | - | `cypress/e2e/07-admin.cy.ts` | [2 file](../evidence/ADM/ADM-08/) | ✅ Pass |
| US09 Back office | - | ADM-09 Cancelling an order from the back office returns the stock | - | `cypress/e2e/07-admin.cy.ts` | [3 file](../evidence/ADM/ADM-09/) | ✅ Pass |
| US10 Service contract | - | API-01 POST /api/auth/login returns 200, the user and a session cookie | - | `cypress/e2e/08-api.cy.ts` | [1 file](../evidence/API/API-01/) | ✅ Pass |
| US10 Service contract | - | API-02 POST /api/auth/login returns 401 for a wrong password | - | `cypress/e2e/08-api.cy.ts` | [1 file](../evidence/API/API-02/) | ✅ Pass |
| US10 Service contract | - | API-03 GET /api/products returns 12 products with the agreed fields | - | `cypress/e2e/08-api.cy.ts` | [1 file](../evidence/API/API-03/) | ✅ Pass |
| US10 Service contract | - | API-04 GET /api/cart returns 401 without a session | - | `cypress/e2e/08-api.cy.ts` | [1 file](../evidence/API/API-04/) | ✅ Pass |
| US10 Service contract | - | API-05 POST /api/orders returns 400 when the cart is empty | - | `cypress/e2e/08-api.cy.ts` | [1 file](../evidence/API/API-05/) | ✅ Pass |
| US10 Service contract | - | API-06 Admin endpoints return 403 to a customer | - | `cypress/e2e/08-api.cy.ts` | [1 file](../evidence/API/API-06/) | ✅ Pass |
| US11 Navigation and layout | - | NAV-01 An unknown address shows the 404 page | - | `cypress/e2e/09-navigation.cy.ts` | [1 file](../evidence/NAV/NAV-01/) | ✅ Pass |
| US11 Navigation and layout | - | NAV-02 On a phone the navigation collapses into a menu | - | `cypress/e2e/09-navigation.cy.ts` | [2 file](../evidence/NAV/NAV-02/) | ✅ Pass |
| US11 Navigation and layout | - | NAV-03 A category on the home page opens the filtered catalogue | - | `cypress/e2e/09-navigation.cy.ts` | [2 file](../evidence/NAV/NAV-03/) | ✅ Pass |

## Độ phủ theo user story

| User story | Số test case | Đạt | Positive | Negative |
|---|---|---|---|---|
| US01 Sign in and sign out | 9 | 9 | 4 | 5 |
| US05 Create an account | 7 | 7 | 2 | 5 |
| US02 Browse the catalogue | 11 | 11 | 6 | 5 |
| US03 Shopping cart | 10 | 10 | 6 | 4 |
| US06 Shipping fee rules | 4 | 4 | 4 | 0 |
| US04 Checkout | 7 | 7 | 3 | 4 |
| US07 Order history and cancellation | 5 | 5 | 3 | 2 |
| US08 Profile | 3 | 3 | 1 | 2 |
| US09 Back office | 9 | 9 | 6 | 3 |
| US10 Service contract | 6 | 6 | 2 | 4 |
| US11 Navigation and layout | 3 | 3 | 2 | 1 |
