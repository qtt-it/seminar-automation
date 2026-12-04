# One scenario set, three tools

The same three scenarios are written once per tool, against the same app, so
the tools can be compared on code size and run time.

| # | Scenario |
|---|---|
| S1 | Sign in with a valid account |
| S2 | Sign in is rejected when the password is wrong |
| S3 | Buy a product from the catalogue to the order confirmation |

| Tool | File | Generation |
|---|---|---|
| Selenium WebDriver 4 | `selenium/shop.test.mjs` | The tool the source paper surveys (2014) |
| Cypress | `cypress/shop.cy.ts` | Runs inside the browser (2017) |
| Playwright | `playwright/shop.spec.ts` | Drives the browser over its debugging protocol (2020) |

Run the measurement (the app must be running on port 3100):

```bash
npm run compare          # 5 runs per tool, writes reports/tool-comparison.{json,md}
```
