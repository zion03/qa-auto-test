# AI Worklog

Log of work done with an AI assistant: what was asked, what was produced, what was fixed manually.

| # | Date | Task | Tool / model | Result | Manual fixes / notes |
|---|------|------|--------------|--------|----------------------|
| 1 | 2026-11-28 | Project scaffold: Playwright + TS, config (ui/api), folder structure, CLAUDE.md, README, CI | Claude (Claude Code) | Scaffold created; `npm install` and `npm test` pass (0 tests) | — |
| 2 | 2026-11-28 | Specs for UI (login, catalog, sorting, cart, checkout) and API (auth, booking lifecycle) | Claude (Claude Code) | 7 spec files, 16 ACs with exact expected texts / status codes | — |
| 3 | 2026-11-28 | First UI test from spec: AC-LOGIN-01 | Claude (Claude Code) | `LoginPage` / `InventoryPage` POM, fixtures, `tests/ui/login.spec.ts`; result of the CI run below | — |
| 4 | 2026-11-28 | First API test from spec: AC-BOOKING-01 (full booking lifecycle) | Claude (Claude Code) | `tests/api/booking.spec.ts`, test data in `test-data/api.ts` and `test-data/bookings.ts` | — |
| 5 | 2026-11-28 | Remaining tests for all ACs in all specs | Claude (Claude Code) | 14 new tests (16 total); 15 pass, 1 real app bug found (BUG-001) and marked `test.fail()` | — |

## Session details

### 1. Project scaffold (2026-11-28)

**Prompt (summary):** generate a basic project scaffold without tests, with a README, so everything can already be run.

**Done:**
- `playwright.config.ts` with two projects (`ui`, `api`), retries in CI, HTML report; npm scripts use `--pass-with-no-tests` so a run without tests is green
- folder structure: `specs/`, `tests/`, `pages/`, `fixtures/`, `test-data/`
- `CLAUDE.md` with test generation rules (including an English-only rule for repository content)
- GitHub Actions workflow that uploads the HTML report as an artifact

**Verification:** `npm ci`, `npm test`, `npm run typecheck`.

**AI mistakes caught:** `passWithNoTests` was first put in `playwright.config.ts`, but it is only a CLI flag (`--pass-with-no-tests`); moved to npm scripts. `tsconfig.json` used options removed in TypeScript 7 (`moduleResolution: node`, `baseUrl`); fixed.

**Manual fixes:** —

### 2. Specifications (2026-11-28)

**Prompt (summary):** write specs for the assignment: UI 5-7 main scenarios (login, catalog, sorting, cart, checkout) plus 2-3 negative/edge cases; API flow auth → create → update → delete → verify gone plus 2-3 negative cases. Specs must be ready for test generation.

**Done:**
- `specs/ui/`: login, catalog, sorting, cart, checkout (10 ACs, 3 negative)
- `specs/api/`: auth, booking (6 ACs, 4 negative)
- each spec lists data-test locators, test data and exact expected texts / status codes
- known API quirks recorded: `DELETE` returns `201` (documented), invalid credentials return `200`, invalid booking payload returns `500`; the last two are noted as bug candidates without weakening the ACs

**Verification:** expected texts and codes come from the public behaviour of both apps; the sandbox could not reach the targets, so they are verified on the first CI run of the generated tests.

**Manual fixes:** —

### 3. First UI test: AC-LOGIN-01 (2026-11-28)

**Prompt (summary):** generate the first real UI test from the specs.

**Done:**
- `pages/LoginPage.ts`, `pages/InventoryPage.ts` (data-test locators)
- `loginPage` and `inventoryPage` fixtures in `fixtures/index.ts`
- `tests/ui/login.spec.ts` with one test, `AC-LOGIN-01`, asserting exactly what the AC states: URL `/inventory.html`, title `Products`, no error message

**Verification:** `npm run typecheck`, `npx playwright test --list` locally; the test itself was run in GitHub Actions (the sandbox cannot reach saucedemo.com).

**AI mistakes caught:** the first draft built the URL regex from a string with manual escaping (`new RegExp(path.replace('.', '\\.'))`), which is hard to read and escapes only the first dot; replaced with a literal regex `/\/inventory\.html$/`.

**Manual fixes:** —

### 4. First API test: AC-BOOKING-01 (2026-11-28)

**Prompt (summary):** add one API test to see how the API part works.

**Done:**
- `test-data/api.ts` (admin credentials, env-overridable) and `test-data/bookings.ts` (`newBooking`, `updatedBooking`, typed `Booking`)
- `tests/api/booking.spec.ts`: one test, `AC-BOOKING-01`, with one `test.step` per step of the AC (auth, create, read, update, read updated, delete with expected `201`, verify `404`); bodies are compared with deep equality

**Verification:** `npm run typecheck`, `npx playwright test --list` locally; the test itself was run in GitHub Actions.

**AI mistakes caught:** the first draft also added an `authToken` fixture that this test did not use (auth is step 1 of the AC itself); removed as dead code, to be added with AC-BOOKING-02, which needs a token as a precondition.

**Manual fixes:** —

### 5. Remaining tests for all specs (2026-11-28)

**Prompt (summary):** write all missing tests from the specs.

**Done:**
- POM: header elements (`title`, cart badge/link) moved to `BasePage`; `InventoryPage` extended (cards, sorting, add/remove); new `CartPage`, `CheckoutPage`
- fixture `loggedIn` (logs in as `standard_user`, returns `InventoryPage`), plus `cartPage`, `checkoutPage`
- test data: `test-data/products.ts`, `test-data/checkout.ts`, `users.lockedOut`, `invalidBooking`
- tests: LOGIN-02..03, CATALOG-01, SORT-01..02, CART-01..02, CHECKOUT-01..02, AUTH-01..02, BOOKING-02..04

**Verification:** tests were first pushed to a branch (`tests/all-specs`) so `main` stayed green during triage. First CI run: 15 passed, 1 failed: AC-BOOKING-03 expected `400`, got `500` on all three attempts. That is application behaviour that contradicts the AC, so it was filed as BUG-001 in the README and the test was marked `test.fail()` with the `400` assertion unchanged. Second CI run: all green (15 passed, 1 expected failure).

**AI mistakes caught:** the `authToken` fixture was re-added for future use but no test needed it (AC-BOOKING-02 checks the request *without* a token); removed again as dead code.

**Manual fixes:** —
