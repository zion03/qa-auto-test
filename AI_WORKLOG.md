# AI Worklog

How this repository was built together with an AI agent: the instructions the agent followed, the key prompts, where the agent made mistakes and how they were caught.

- **Agent:** Claude (Claude Code), working in a sandbox; tests verified in GitHub Actions
- **Human role:** task definition, review of every step, approval before pushing, triage decisions

## Agent instructions

The agent's rules live in [`CLAUDE.md`](CLAUDE.md) and are loaded automatically at the start of every session. In short:

- **Spec-driven:** tests are generated only from acceptance criteria (`AC-<CODE>-<NN>`) in `specs/`; one test per AC, AC ID in the test title.
- **Locators and structure:** `data-test` locators via `getByTestId`, Page Object Model in `pages/`, shared fixtures in `fixtures/`, data in `test-data/`.
- **Assertions:** web-first assertions, no sleeps; **never weaken an assertion to get green**.
- **App failures are bugs:** bug report in README, correct assertion kept, test marked `test.fail()`.
- **No unused helpers:** do not add fixtures, page objects or helpers that no test uses yet.
- **English only** for everything committed.

## Key prompts

Prompts given to the agent at each stage (lightly edited for typos).

| # | Stage | Prompt |
|---|-------|--------|
| 1 | Scaffold | "Let's generate a basic project scaffold, without tests for now, but with a README, so everything can already be run. Next step we'll prepare specifications and generate the first test." |
| 2 | Specs | "Let's write the specs according to our assignment: UI (saucedemo.com, standard_user): 5-7 tests for the main scenarios (login, catalog, sorting, cart, checkout) plus 2-3 negative/edge cases. API (restful-booker): flow auth → create booking → update → delete → verify it is gone, plus 2-3 negative cases. Specs must be ready for generating tests from them." |
| 3 | First UI test | "Let's generate 1 first real UI test from the specs." |
| 4 | First API test | "Now add 1 API test to see how it works." |
| 5 | All tests | "Yes, let's write all missing tests from the specs." |
| 6 | Self-check | "Here is the assignment again. Check how well our solution matches what was asked. Do we need to do anything else?" |

Each prompt was followed by a review of the diff and the CI result before the next step.

## Agent mistakes

| # | Mistake | How it was noticed | Fix |
|---|---------|--------------------|-----|
| 1 | Put `passWithNoTests: true` into `playwright.config.ts`. The option does not exist in the config; it is only a CLI flag. | `npx playwright test` still exited with code 1 and "No tests found". Searching the Playwright sources showed only `--pass-with-no-tests`. | Flag moved to the npm scripts. |
| 2 | Generated `tsconfig.json` with `moduleResolution: "node"` and `baseUrl`, both removed in TypeScript 7 (the installed version). | `npm run typecheck` failed with TS5108 / TS5102. | Switched to `module` / `moduleResolution: "nodenext"`, removed `baseUrl`. |
| 3 | Built the URL assertion as `new RegExp(path.replace('.', '\\.'))`: `String.replace` with a string escapes only the **first** dot, so the pattern was looser than intended. | Diff review before commit. | Replaced with a literal regex `/\/inventory\.html$/`. |
| 4 | Added an `authToken` fixture that no test used, **twice**: first with AC-BOOKING-01 (auth is a step of that AC itself), then again with the remaining tests (AC-BOOKING-02 deliberately sends no token). | Diff review: the fixture had no references. The repeat showed the agent tends to add "for later" code. | Removed both times; added the "no unused helpers" rule to `CLAUDE.md` so it does not happen again. |

**Not an agent mistake:** AC-BOOKING-03 failed in CI (`500` instead of `400`). It was triaged as an application bug (BUG-001 in the README), not "fixed" by changing the expected status. The assertion is unchanged and the test is marked `test.fail()`.

## Sessions

| # | Task | Result |
|---|------|--------|
| 1 | Project scaffold: Playwright + TS, `ui` / `api` projects, folder structure, `CLAUDE.md`, README, CI | `npm install`, `npm test` (0 tests) and `npm run typecheck` pass; CI green |
| 2 | Specs for UI (login, catalog, sorting, cart, checkout) and API (auth, booking) | 7 spec files, 16 ACs with exact expected texts and status codes, data-test locators and test data |
| 3 | First UI test: AC-LOGIN-01 | `LoginPage`, `InventoryPage`, fixtures; passed in CI against the live site |
| 4 | First API test: AC-BOOKING-01 (full lifecycle, one `test.step` per step) | Passed in CI against the live API |
| 5 | Remaining 14 tests | Developed on a branch so `main` stayed green; first run: 15 passed, 1 failed (BUG-001); after triage: all green, merged as one commit |
| 6 | Self-check against the assignment | Added this structure to AI_WORKLOG and the "Not covered" and "Working with AI" sections to the README |

### Notes on verification

The agent's sandbox could not reach saucedemo.com or restful-booker, so expected texts and status codes in the specs were written from the documented behaviour of both apps and then confirmed by running the tests in GitHub Actions. Every spec value except the BUG-001 case held on the first CI run.
