# qa-auto-test

Automated tests with **Playwright + TypeScript**, following a **spec-driven** approach: first a specification with acceptance criteria, then one test per criterion. Tests are generated with AI assistance according to the rules in [`CLAUDE.md`](CLAUDE.md).

| Area | Target |
|------|--------|
| UI  | [SauceDemo](https://www.saucedemo.com), user `standard_user` |
| API | [Restful Booker](https://restful-booker.herokuapp.com) |

## Quick start

Requires Node.js 18+ (CI uses 22).

```bash
npm install
npx playwright install chromium   # one-time browser download
npm test
```

## Commands

| Command | What it does |
|---------|--------------|
| `npm test` | all tests (both projects) |
| `npm run test:ui` | UI only (`tests/ui`, Chromium) |
| `npm run test:api` | API only (`tests/api`) |
| `npm run report` | open the last HTML report |
| `npm run typecheck` | TypeScript type check |

Also useful: `npx playwright test --headed`, `npx playwright test --ui`, `npx playwright test -g "AC-CART-01"`.

Base URLs can be overridden with the `UI_BASE_URL` and `API_BASE_URL` environment variables.

## Project structure

```
.
├── specs/                  # specifications: feature description + acceptance criteria (AC)
│   ├── _TEMPLATE.md        # specification template
│   ├── ui/
│   └── api/
├── tests/                  # tests: one test per AC, AC ID in the test title
│   ├── ui/
│   └── api/
├── pages/                  # Page Object Model for UI
├── fixtures/               # shared fixtures (import test/expect from here)
├── test-data/              # test data
├── playwright.config.ts    # ui and api projects, reporters, retries
├── CLAUDE.md               # rules for AI test generation
├── AI_WORKLOG.md           # AI usage log
└── .github/workflows/      # CI
```

## Workflow

1. **Specification.** A feature is described in `specs/ui/<feature>.md` or `specs/api/<feature>.md` using the template. Every acceptance criterion has an ID like `AC-<CODE>-<NN>`, e.g. `AC-CART-01`.
2. **Test generation.** AI generates tests only from the ACs in the spec, following `CLAUDE.md`: `data-test` locators, POM, one test per AC, AC ID in the test title.
3. **Run and triage.** If a test fails because of application behaviour, that is a bug: it is documented in the "Bugs found" section and the test is marked with `test.fail()` referencing the bug. Weakening assertions to make a test pass is not allowed.
4. **Log.** Every AI session is recorded in `AI_WORKLOG.md`.

## CI

GitHub Actions ([`.github/workflows/playwright.yml`](.github/workflows/playwright.yml)) runs on every push and pull request: installs dependencies, type-checks, runs the tests. The HTML report is always uploaded as the `playwright-report` artifact, even when tests fail. Failed tests are retried twice in CI.

## Coverage

| Specification | ACs | Negative / edge | Tests | Status |
|---------------|-----|-----------------|-------|--------|
| [UI: Login](specs/ui/login.md) | AC-LOGIN-01..03 | 02, 03 | [login.spec.ts](tests/ui/login.spec.ts): 01 | 1/3 automated |
| [UI: Catalog](specs/ui/catalog.md) | AC-CATALOG-01 | — | — | spec ready |
| [UI: Sorting](specs/ui/sorting.md) | AC-SORT-01..02 | — | — | spec ready |
| [UI: Cart](specs/ui/cart.md) | AC-CART-01..02 | — | — | spec ready |
| [UI: Checkout](specs/ui/checkout.md) | AC-CHECKOUT-01..02 | 02 | — | spec ready |
| [API: Auth](specs/api/auth.md) | AC-AUTH-01..02 | 02 | — | spec ready |
| [API: Booking](specs/api/booking.md) | AC-BOOKING-01..04 | 02, 03, 04 | [booking.spec.ts](tests/api/booking.spec.ts): 01 | 1/4 automated |

Totals: UI 10 ACs (7 main + 3 negative), API 6 ACs (2 positive including the full lifecycle flow + 4 negative).

## Bugs found

_None yet._

| ID | AC | Steps | Expected | Actual |
|----|----|-------|----------|--------|
| — | — | — | — | — |
