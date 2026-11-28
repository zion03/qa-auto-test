# <Feature name>

- **Area:** UI | API
- **Target:** https://www.saucedemo.com | https://restful-booker.herokuapp.com
- **Feature code:** `<CODE>` (e.g. `CART`, `LOGIN`, `BOOKING`), used in AC IDs
- **Test file:** `tests/<ui|api>/<feature>.spec.ts`

## Description

Short description of the feature and how a user/client interacts with it.

## Preconditions

- e.g. logged in as `standard_user`
- e.g. valid auth token obtained via `POST /auth`

## Test data

- Reference `test-data/*` entries, or describe the data inline.

## Acceptance criteria

Each AC is atomic and verifiable. One AC = one test. The test title starts with the AC ID.

### AC-<CODE>-01: <short title>

- **Given** <state>
- **When** <action>
- **Then** <observable, checkable result>

### AC-<CODE>-02: <short title>

- **Given** ...
- **When** ...
- **Then** ...

## Out of scope

- What this spec intentionally does not cover.

## Known bugs

| AC | Bug | Status |
|----|-----|--------|
| _none yet_ | | |
