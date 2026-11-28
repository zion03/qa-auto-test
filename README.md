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

## Working with AI

Tests were written together with an AI agent (Claude Code):

- [`CLAUDE.md`](CLAUDE.md): rules the agent follows (spec-driven, one test per AC, data-test locators, POM, never weaken assertions, bugs via `test.fail()`).
- [`AI_WORKLOG.md`](AI_WORKLOG.md): key prompts, sessions, and the places where the agent made mistakes and how they were caught.

## CI

GitHub Actions ([`.github/workflows/playwright.yml`](.github/workflows/playwright.yml)) runs on every push and pull request: installs dependencies, type-checks, runs the tests. The HTML report is always uploaded as the `playwright-report` artifact, even when tests fail. Failed tests are retried twice in CI.

## Coverage

| Specification | ACs | Negative / edge | Tests | Status |
|---------------|-----|-----------------|-------|--------|
| [UI: Login](specs/ui/login.md) | AC-LOGIN-01..03 | 02, 03 | [login.spec.ts](tests/ui/login.spec.ts) | 3/3 passing |
| [UI: Catalog](specs/ui/catalog.md) | AC-CATALOG-01 | — | [catalog.spec.ts](tests/ui/catalog.spec.ts) | 1/1 passing |
| [UI: Sorting](specs/ui/sorting.md) | AC-SORT-01..02 | — | [sorting.spec.ts](tests/ui/sorting.spec.ts) | 2/2 passing |
| [UI: Cart](specs/ui/cart.md) | AC-CART-01..02 | — | [cart.spec.ts](tests/ui/cart.spec.ts) | 2/2 passing |
| [UI: Checkout](specs/ui/checkout.md) | AC-CHECKOUT-01..02 | 02 | [checkout.spec.ts](tests/ui/checkout.spec.ts) | 2/2 passing |
| [API: Auth](specs/api/auth.md) | AC-AUTH-01..02 | 02 | [auth.spec.ts](tests/api/auth.spec.ts) | 2/2 passing |
| [API: Booking](specs/api/booking.md) | AC-BOOKING-01..04 | 02, 03, 04 | [booking.spec.ts](tests/api/booking.spec.ts) | 3/4 passing, 1 known bug (BUG-001) |

Totals: 16 ACs, 16 tests (one per AC). UI 10 (7 main + 3 negative), API 6 (2 positive including the full lifecycle flow + 4 negative). 15 pass, 1 is an expected failure for a known bug.

## Not covered (deliberately)

The scope follows the assignment (5-7 main UI scenarios plus 2-3 negative, the API booking flow plus 2-3 negative) with one test per AC. Everything below was left out on purpose to stay within the time box; most items reuse an already tested mechanism and would be cheap to add.

**UI**

| Area | Not covered | Why |
|------|-------------|-----|
| Login | Other demo users (`problem_user`, `performance_glitch_user`, `error_user`, `visual_user`) | Each exposes a different deliberate defect; worth a separate spec |
| Login | Empty username / password validation, logout | Same error mechanism as AC-LOGIN-02/03; logout not required by the task |
| Catalog | Product detail page, images | Not part of the main scenarios |
| Sorting | `az` (default) and `hilo` | Same mechanism as AC-SORT-01/02; easy to add as data-driven cases |
| Sorting | Sort persistence after navigation | Not part of the main scenarios |
| Cart | Cart persistence across logout / login | Not part of the main scenarios |
| Checkout | First / last name required messages, Cancel buttons | Same mechanism as AC-CHECKOUT-02 |
| Checkout | Totals with several products | AC-CHECKOUT-01 already checks item total, 8% tax and total |
| Checkout | Checkout with an empty cart | The app appears to allow it; a bug candidate that needs its own spec |
| Non-functional | Browsers other than Chromium, visual regression, accessibility, performance | Outside the assignment |

**API**

| Area | Not covered | Why |
|------|-------------|-----|
| Booking | `PATCH` (partial update), `GET /booking` list and filters | Not part of the required flow |
| Auth | `Authorization: Basic` as alternative to the token, token expiry | Not part of the required flow |
| Auth | Status code for invalid credentials (`200` instead of `401`) | Not in an AC; recorded under "Observations" |
| Validation | Date validation (checkout before checkin), field types | Possible follow-up negative cases |

## Bugs found

Tests for known bugs keep the correct assertion and are marked `test.fail()`, so the suite stays green while the bug is open and turns red when it is fixed (then remove `test.fail()`).

### BUG-001: `POST /booking` with missing required fields returns 500 instead of 400

- **AC:** [AC-BOOKING-03](specs/api/booking.md), test `tests/api/booking.spec.ts`
- **Severity:** Medium (server error on client input; no validation message for the client)
- **Steps:**
  1. `POST https://restful-booker.herokuapp.com/booking` with headers `Content-Type: application/json`, `Accept: application/json`
  2. Body: a valid booking without `firstname` and `totalprice`:
     `{"lastname":"Doe","depositpaid":true,"bookingdates":{"checkin":"2027-01-10","checkout":"2027-01-15"},"additionalneeds":"Breakfast"}`
- **Expected:** `400 Bad Request` (client error), no booking created
- **Actual:** `500 Internal Server Error`
- **Found:** 2026-11-28, GitHub Actions run, reproduced on the first try and on both retries

### Observations (not filed as bugs)

- `POST /auth` with invalid credentials returns `200` with `{"reason":"Bad credentials"}` instead of `401`. Not covered by an AC; see the note in [specs/api/auth.md](specs/api/auth.md).
- `DELETE /booking/{id}` returns `201 Created`. This matches the API documentation, so it is treated as a quirk.
