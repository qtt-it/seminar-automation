# Web automation testing seminar

Seminar project for the Software Testing course (IT207DL01, Hoa Sen University), topic 17:
M. Sharma & R. Angmo, *Web based Automation Testing and Tools*, IJCSIT 5(1), 2014, pp. 908-912.

The paper surveys ten automation tools and concludes that Selenium is the best one, without measurements.
This repo checks that claim in practice: it ships its own multi-page web app, a Cypress suite of 74 test
cases that photographs what it verifies, and the same three scenarios written in Selenium, Cypress and
Playwright so the tools can be measured against each other.

| | |
|---|---|
| Live evidence site | https://qtt-it.github.io/seminar-automation/ |
| Last run | 74/74 passed in 57 s, 136 annotated screenshots |
| Tool comparison | [docs/data/tool-comparison.md](docs/data/tool-comparison.md) |

![Evidence sample: a red box around the element the test just verified](evidence/SHIP/SHIP-03/03-100-10-5.png)

## What is in here

```
apps/web/            MiniShop, the system under test (Next.js 14 + TypeScript + Tailwind)
  app/               14 screens: home, login, register, catalogue, product, cart, checkout,
                     orders, order detail, account, admin overview/products/orders, 404
  app/api/           17 route handlers (auth, products, cart, coupons, orders, admin, test reset)
  lib/rules.ts       business rules and validation shared by UI and API
cypress/
  e2e/               9 spec files, 74 test cases (ids like AUTH-02, SHIP-03)
  support/           shared commands and cy.evidence()
evidence/            red-box screenshots and API exchanges, one folder per test case
compare/             the same 3 scenarios in Selenium, Cypress and Playwright
scripts/             evidence index, test catalogue, report and slide generators
docs/                test plan, test cases, traceability matrix, Jira import, recording script
.github/workflows/   CI: build, run Cypress, measure the three tools, publish evidence
```

## Run it

Needs Node.js 18+ and Google Chrome (for the tool comparison).

```bash
npm install
npm test                 # build the app, run the 74 cases headless, rebuild evidence and docs
```

Other commands:

```bash
npm run dev              # the app on http://localhost:3100 with hot reload
npm start                # the built app on http://localhost:3100
npm run cy:open          # Cypress runner, step-by-step view (start the app first)
npm run cy:run           # headless run against an app that is already up
npm run evidence         # rebuild evidence/index.html, docs/test-cases.md, the matrix, the Jira CSV
npm run compare:serve    # measure Selenium vs Cypress vs Playwright, 5 runs each
```

Demo accounts: `demo / demo123` (customer), `admin / admin123` (admin), `locked / locked123` (locked).
These are seed data for the demo app.

## How evidence works

Every important assertion is followed by `.evidence("label")`:

```ts
cy.tid("login-error")
  .should("have.text", "Invalid username or password")
  .evidence("error message is shown");
```

The command draws a red box around that element, tags it with the case id and step number, stamps the
test title and time along the bottom, and takes a screenshot. Files land in
`evidence/<MODULE>/<CASE-ID>/<NN>-<label>.png`. API cases store the request and response as JSON instead.
The app itself never uses red, so the box always stands out. Open `evidence/index.html` for the gallery.

## How the tests are designed

- Each case starts from seed data: `beforeEach` calls `POST /api/test/reset`.
- Set-up goes through the API; only the behaviour under test goes through the UI.
- Elements are located by `data-testid`, never by text, CSS class or XPath.
- Case ids tie everything together: Jira issue, test title, evidence folder, traceability matrix.
- Techniques used: equivalence partitioning, boundary values, decision table, state transition,
  use-case scenarios and error guessing. See [docs/test-plan.md](docs/test-plan.md).

## Documents

| Document | What it is |
|---|---|
| [docs/test-plan.md](docs/test-plan.md) | Scope, strategy, techniques, data, exit criteria |
| [docs/test-cases.md](docs/test-cases.md) | All 74 cases with technique, checkpoints and result (generated) |
| [docs/traceability-matrix.md](docs/traceability-matrix.md) | Story → case → spec → evidence → result (generated) |
| [docs/jira-structure.md](docs/jira-structure.md) | Jira layout and how to import [docs/jira-import.csv](docs/jira-import.csv) |
| [docs/kich-ban-quay-dung.md](docs/kich-ban-quay-dung.md) | Recording and editing script for the seminar video (Vietnamese) |
| `scripts/build-report.mjs` | Generates the seminar report (ISO 5966 layout, Vietnamese) from the measured data |
| [evidence/README.md](evidence/README.md) | Evidence index (generated) |

The report PDF and the slide deck are built into `nop-bai/` with `npm run report` and
`node scripts/build-slides.cjs`; that folder is not committed.
