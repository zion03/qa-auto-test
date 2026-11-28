# AI Worklog

Log of work done with an AI assistant: what was asked, what was produced, what was fixed manually.

| # | Date | Task | Tool / model | Result | Manual fixes / notes |
|---|------|------|--------------|--------|----------------------|
| 1 | 2026-11-28 | Project scaffold: Playwright + TS, config (ui/api), folder structure, CLAUDE.md, README, CI | Claude (Claude Code) | Scaffold created; `npm install` and `npm test` pass (0 tests) | — |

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
