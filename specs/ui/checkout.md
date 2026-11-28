# Checkout

- **Area:** UI
- **Target:** https://www.saucedemo.com
- **Feature code:** `CHECKOUT`
- **Test file:** `tests/ui/checkout.spec.ts`

## Description

From the cart the user starts checkout: step one (`/checkout-step-one.html`) collects first name, last name and postal code; step two (`/checkout-step-two.html`) shows an order overview with item total, tax (8%) and total; **Finish** completes the order (`/checkout-complete.html`).

## Preconditions

- Logged in as `standard_user`, Product A (`Sauce Labs Backpack`, $29.99) in the cart, on `/cart.html`.

## Test data

| Field | Value |
|-------|-------|
| First name | `John` |
| Last name | `Doe` |
| Postal code | `12345` |

Expected totals for Product A: item total `$29.99`, tax `$2.40`, total `$32.39`.

## Locators (data-test)

| Element | data-test |
|---------|-----------|
| Checkout button (cart) | `checkout` |
| First name | `firstName` |
| Last name | `lastName` |
| Postal code | `postalCode` |
| Continue | `continue` |
| Error message | `error` |
| Overview item name | `inventory-item-name` |
| Item total | `subtotal-label` |
| Tax | `tax-label` |
| Total | `total-label` |
| Finish | `finish` |
| Complete header | `complete-header` |
| Cart badge | `shopping-cart-badge` |

## Acceptance criteria

### AC-CHECKOUT-01: Successful checkout with one product

- **Given** Product A is in the cart
- **When** the user clicks Checkout, fills First name, Last name and Postal code with the test data and clicks Continue
- **Then** the URL is `/checkout-step-two.html`
- **And** the overview lists `Sauce Labs Backpack`
- **And** `subtotal-label` has text `Item total: $29.99`, `tax-label` has text `Tax: $2.40`, `total-label` has text `Total: $32.39`
- **When** the user clicks Finish
- **Then** the URL is `/checkout-complete.html`
- **And** `complete-header` has text `Thank you for your order!`
- **And** the cart badge is not shown

### AC-CHECKOUT-02: Postal code is required (negative)

- **Given** Product A is in the cart and checkout step one is open
- **When** the user fills First name `John` and Last name `Doe`, leaves Postal code empty and clicks Continue
- **Then** the URL stays `/checkout-step-one.html`
- **And** the error message (`error`) has exact text `Error: Postal Code is required`

## Out of scope

- First/last name required messages (same mechanism).
- Cancel buttons, multi-item totals.
- Checkout with an empty cart. The app is known to allow it; this is a bug candidate to investigate separately, not covered here.

## Known bugs

| AC | Bug | Status |
|----|-----|--------|
| _none yet_ | | |
