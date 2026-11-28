# Authentication

- **Area:** API
- **Target:** https://restful-booker.herokuapp.com
- **Feature code:** `AUTH`
- **Test file:** `tests/api/auth.spec.ts`

## Description

`POST /auth` exchanges admin credentials for a token. The token is sent as a cookie (`Cookie: token=<token>`) on `PUT`, `PATCH` and `DELETE /booking/{id}`.

Request:

```
POST /auth
Content-Type: application/json

{ "username": "admin", "password": "password123" }
```

Success response: `200`, body `{ "token": "<string>" }`.

## Preconditions

- API reachable; the `api` project sends `Accept: application/json` by default.

## Test data

| Key | Username | Password | Source |
|-----|----------|----------|--------|
| admin | `admin` | `password123` | `test-data/api.ts` (to be added), overridable via env |
| invalid | `admin` | `wrong_password` | inline |

## Acceptance criteria

### AC-AUTH-01: Valid credentials return a token

- **Given** valid admin credentials
- **When** the client sends `POST /auth` with them
- **Then** the status is `200`
- **And** the body has a `token` field: a non-empty string
- **And** the body has no `reason` field

### AC-AUTH-02: Invalid credentials do not return a token (negative)

- **Given** username `admin` and password `wrong_password`
- **When** the client sends `POST /auth`
- **Then** the body has no `token` field
- **And** the body is exactly `{ "reason": "Bad credentials" }`

## Notes

- **Bug candidate (status code):** the API is known to answer invalid credentials with `200`, where `401 Unauthorized` would be expected. AC-AUTH-02 checks only the documented body. Decide during triage whether to add a status AC and report it as a bug.

## Out of scope

- `Authorization: Basic` header as an alternative to the token.
- Token expiry.

## Known bugs

| AC | Bug | Status |
|----|-----|--------|
| _none yet_ | | |
