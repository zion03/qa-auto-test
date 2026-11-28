# AI Worklog

Log of work done with an AI assistant: what was asked, what was produced, what was fixed manually.

| # | Date | Task | Tool / model | Result | Manual fixes / notes |
|---|------|------|--------------|--------|----------------------|
| 1 | 2026-11-28 | Project scaffold: Playwright + TS, config (ui/api), folder structure, CLAUDE.md, README, CI | Claude (Claude Code) | Scaffold created; `npm install` and `npm test` pass (0 tests) | — |
| 2 | 2026-11-28 | Specs for UI (login, catalog, sorting, cart, checkout) and API (auth, booking lifecycle) | Claude (Claude Code) | 7 spec files, 16 ACs with exact expected texts / status codes | — |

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
