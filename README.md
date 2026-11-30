# Seminar - Web based Automation Testing and Tools

Demo project for the Software Testing seminar, based on Sharma & Angmo (2014),
*Web based Automation Testing and Tools* (IJCSIT 5(1), 908-912).

Instead of testing a third-party site, this repo ships its own small web app
(a mini shop) and drives it with Playwright, producing annotated evidence
screenshots for each test case.

## Stack

| Part | Tool |
|---|---|
| App | Next.js (App Router) + TypeScript |
| UI | Tailwind CSS + shadcn/ui components |
| Backend | Next.js route handlers (in-memory store) |
| E2E tests | Playwright Test |
| Report | Playwright HTML report + evidence screenshots |

## Layout

```
seminar-automation/
├── apps/web/                # Next.js app (frontend + API routes)
│   ├── app/
│   │   ├── api/             # login, products, cart, checkout handlers
│   │   ├── login/ products/ cart/ checkout/
│   │   └── layout.tsx
│   ├── components/ui/       # shadcn-style Button, Input, Card
│   └── lib/store.ts         # in-memory products + cart
├── tests/                   # Playwright specs + evidence helper
│   ├── evidence.ts          # shoot(): red box + full-page screenshot
│   ├── login.spec.ts        # ATS7, ATS8
│   ├── products.spec.ts     # ATS9, ATS12
│   └── checkout.spec.ts     # ATS15
├── playwright.config.ts
└── package.json             # npm workspaces
```

## Install

Requires Node.js 18+.

```bash
npm install
npm run install:browsers     # chromium only
```

## Run the app

```bash
npm run dev                  # http://localhost:3000
```

Demo login: `demo` / `demo123`.

## Run the tests

```bash
npm test                     # builds + starts the app, runs Playwright
npm run report               # open the HTML report
```

Evidence images are written to `evidence/ATS7.png` ... `evidence/ATS15.png`.

## Test case to Jira mapping

See [docs/jira-structure.md](docs/jira-structure.md).
