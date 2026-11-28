# Login

- **Area:** UI
- **Target:** https://www.saucedemo.com
- **Feature code:** `LOGIN`
- **Test file:** `tests/ui/login.spec.ts`

## Description

The login page is the entry point of the application. A user enters a username and password and clicks **Login**. Valid credentials open the product catalog; invalid or blocked credentials keep the user on the login page and show an error message.

## Preconditions

- Browser opened at the base URL `/` (login page), no active session.

## Test data

| Key | Username | Password | Source |
|-----|----------|----------|--------|
| standard | `standard_user` | `secret_sauce` | `test-data/users.ts` → `users.standard` |
| locked | `locked_out_user` | `secret_sauce` | `test-data/users.ts` → `users.lockedOut` (to be added) |
| invalid password | `standard_user` | `wrong_password` | inline |

## Locators (data-test)

| Element | data-test |
|---------|-----------|
| Username input | `username` |
| Password input | `password` |
| Login button | `login-button` |
| Error message | `error` |
| Catalog page title | `title` |

## Acceptance criteria

### AC-LOGIN-01: Standard user logs in successfully

- **Given** the login page is open
- **When** the user enters `standard_user` / `secret_sauce` and clicks Login
- **Then** the URL is `/inventory.html`
- **And** the page title (`title`) has text `Products`
- **And** no error message (`error`) is shown

### AC-LOGIN-02: Wrong password is rejected (negative)

- **Given** the login page is open
- **When** the user enters `standard_user` / `wrong_password` and clicks Login
- **Then** the URL stays `/` (login page)
- **And** the error message (`error`) has exact text `Epic sadface: Username and password do not match any user in this service`

### AC-LOGIN-03: Locked out user cannot log in (negative)

- **Given** the login page is open
- **When** the user enters `locked_out_user` / `secret_sauce` and clicks Login
- **Then** the URL stays `/` (login page)
- **And** the error message (`error`) has exact text `Epic sadface: Sorry, this user has been locked out.`

## Out of scope

- Other demo users (`problem_user`, `performance_glitch_user`, `error_user`, `visual_user`).
- Logout, session expiry, empty-field validation.

## Known bugs

| AC | Bug | Status |
|----|-----|--------|
| _none yet_ | | |
