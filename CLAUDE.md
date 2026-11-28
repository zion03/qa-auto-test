# CLAUDE.md: rules for AI-assisted test generation

This repository is a spec-driven Playwright + TypeScript test suite.
- UI target: https://www.saucedemo.com (user `standard_user`)
- API target: https://restful-booker.herokuapp.com

## Workflow

1. A feature is described in `specs/ui/<feature>.md` or `specs/api/<feature>.md`, based on `specs/_TEMPLATE.md`.
2. Each acceptance criterion has a stable ID: `AC-<CODE>-<NN>` (e.g. `AC-CART-01`).
3. Tests are generated **only** from those acceptance criteria into `tests/ui/<feature>.spec.ts` or `tests/api/<feature>.spec.ts`.
4. Every AI session that changes the repo is logged in `AI_WORKLOG.md`.

## Hard rules

- **English only.** Everything committed to this repository (code, comments, test titles, specs, README, AI_WORKLOG, commit messages) is written in English, even when the conversation with the user is in another language.
- **Generate only from AC in a spec.** Do not invent behaviour or add tests without a matching AC. If something is missing or ambiguous, propose an AC change to the spec first.
- **One test per AC.** The test title starts with the AC ID: `test('AC-CART-01: adds item to cart', ...)`. Group a spec's tests in one `test.describe` named after the feature.
- **Locators:** use `data-test` attributes via `page.getByTestId(...)` (configured as `testIdAttribute: 'data-test'`). Fall back to role/text locators only when no `data-test` exists, and note it in a comment. No XPath, no CSS chains tied to layout.
- **Page Object Model:** UI interactions live in `pages/` (extend `BasePage`). Tests contain steps and assertions, not raw selectors.
- **Fixtures:** import `test` / `expect` from `fixtures/index.ts`, not directly from `@playwright/test`. Register page objects and API helpers as fixtures.
- **Test data** lives in `test-data/`. No secrets in code; overrides via env vars.
- **Assertions:** use web-first assertions (`await expect(locator).toBeVisible()` etc.). No `waitForTimeout`.
- **API tests** use the `request` fixture with the `api` project's `baseURL`; check status code, and body shape/values relevant to the AC.
- **Never weaken an assertion to make a test pass.** Do not loosen expected values, remove checks, add retries/sleeps, or skip tests to get green.
- **App failures are bugs, not test failures to hide.** If the app behaves differently from the AC:
  1. Write a bug report in the README "Bugs found" section (ID, AC, steps, expected, actual).
  2. Keep the correct assertion and mark the test with `test.fail()` plus a comment referencing the bug ID.
  3. Add the bug to the spec's "Known bugs" table.
- Tests must be independent and runnable in parallel; no ordering dependencies.
- **No unused helpers.** Do not add fixtures, page objects, methods or test data that no test uses yet; add them together with the first test that needs them.

## Commands

- `npm test`: all projects
- `npm run test:ui` / `npm run test:api`: one project
- `npm run report`: open the last HTML report
- `npm run typecheck`: TypeScript check
