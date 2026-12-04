# Test plan · MiniShop

## 1. Objective

Confirm that MiniShop behaves as its business rules require, and keep an automated regression suite that can run after every code change.

## 2. Scope

| In scope | Out of scope |
|---|---|
| Sign in, sign out, account lockout | Performance and load testing |
| Account registration | In-depth security testing |
| Catalogue: search, filter, sort, product page | Firefox, Safari |
| Cart, coupons, shipping fee | A real payment gateway |
| Checkout, order history, cancellation | Email and SMS delivery |
| Profile | |
| Back office: products, orders, overview | |
| API contract and authorisation | |
| Navigation, 404 page, 390px layout | |

## 3. Strategy

| Layer | Tool | Test cases | Purpose |
|---|---|---|---|
| UI, end to end | Cypress | 68 | Behaviour the user can see |
| API | Cypress `cy.request` | 6 | Status codes, payloads, authorisation |
| Tool comparison | Selenium, Cypress, Playwright | 3 scenarios × 3 | Measurements for the report; not part of the regression suite |

Rules for writing tests:

1. **Every case is independent.** `beforeEach` calls `POST /api/test/reset` to restore the seed data.
2. **Set up through the API, test through the UI.** Signing in, filling the cart and placing an order during set-up use `cy.request`; only the behaviour the case is about goes through the page.
3. **Locate by `data-testid`.** Never by visible text, CSS class or XPath.
4. **Every important assertion has evidence.** Call `.evidence("label")` right after `should(...)`.
5. **A test title starts with its case id**, for example `AUTH-02 ...`, which links it to Jira and to its evidence folder.

## 4. Test design techniques

| Technique | Where it is used | Example |
|---|---|---|
| Equivalence partitioning | Sign in, forms, coupons | Valid / unknown / expired coupon: CART-06, 07, 08 |
| Boundary value analysis | Password, quantity, shipping fee, phone | 7- and 8-character password: REG-03, REG-04. Orders of 99.98 and 100.00: SHIP-01, SHIP-02 |
| Decision table | Shipping fee by order value and coupon type | SHIP-01 to SHIP-04 |
| State transition | Order life cycle, account lockout | ADM-07 (valid path), ADM-08 (skipped state), AUTH-09 (3 failed attempts) |
| Use-case scenario | End-to-end business flows | CHK-01, from catalogue to order confirmation |
| Error guessing | Cases that are easy to overlook | ORD-04 opening someone else's order, CAT-10 unknown product id |

Full catalogue: [test-cases.md](test-cases.md). Traceability: [traceability-matrix.md](traceability-matrix.md).

## 5. Test data

| Kind | Value |
|---|---|
| Customer account | `demo` / `demo123` |
| Admin account | `admin` / `admin123` |
| Locked account | `locked` / `locked123` |
| Products | 12 products in 4 categories; `Numeric Keypad` is out of stock; `Studio USB Microphone` has 3 left |
| Coupons | `SEMINAR10` (10%), `FREESHIP`, `SUMMER24` (expired) |

This is seed data of the demo app, not real accounts.

## 6. Environment

| Component | Version |
|---|---|
| App | Next.js 14, production build, port 3100 |
| Node.js | 22 on CI, 18 or later locally |
| Cypress | 16.5.0, Electron (default) or Chrome |
| CI | GitHub Actions, `ubuntu-latest` |

## 7. Criteria

- **Entry:** the app builds and answers on `http://localhost:3100`.
- **Pass:** 100% of the cases pass; a case that only passes on a retry is treated as a latent defect.
- **Exit:** the run has an HTML report, videos, the evidence folder and the traceability matrix.

## 8. Deliverables

| Deliverable | Location |
|---|---|
| Test code | `cypress/e2e/*.cy.ts` |
| Evidence | `evidence/` (red-box screenshots, JSON), `evidence/index.html` |
| Run report | `reports/cypress/index.html`, `reports/videos/` (generated on each run, not committed) |
| Test catalogue, traceability matrix | `docs/test-cases.md`, `docs/traceability-matrix.md` |
| Tool comparison measurements | `docs/data/tool-comparison.md` |

## 9. Risks

| Risk | Mitigation |
|---|---|
| Flaky tests caused by timing | Rely on Cypress retry-ability; no fixed `cy.wait` inside the specs |
| One test's data affects another | Reset the data before each test |
| A UI change breaks the tests | Locate by `data-testid` |
| Documents drift from the code | Catalogue, matrix and evidence gallery are generated from the run |
