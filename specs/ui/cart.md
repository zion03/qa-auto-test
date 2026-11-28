# Shopping cart

- **Area:** UI
- **Target:** https://www.saucedemo.com
- **Feature code:** `CART`
- **Test file:** `tests/ui/cart.spec.ts`

## Description

The user adds products to the cart from the catalog. The cart icon in the header shows a badge with the number of items. The cart page (`/cart.html`) lists added items with name, quantity and price; items can be removed there.

## Preconditions

- Logged in as `standard_user`, cart empty, on `/inventory.html`.

## Test data

- Product A: `Sauce Labs Backpack`, $29.99, slug `sauce-labs-backpack`
- Product B: `Sauce Labs Bike Light`, $9.99, slug `sauce-labs-bike-light`

## Locators (data-test)

| Element | data-test |
|---------|-----------|
| Add to cart (catalog) | `add-to-cart-<slug>` |
| Remove (catalog / cart) | `remove-<slug>` |
| Cart badge | `shopping-cart-badge` |
| Cart link | `shopping-cart-link` |
| Cart item | `inventory-item` |
| Cart item name | `inventory-item-name` |
| Cart item price | `inventory-item-price` |
| Cart item quantity | `item-quantity` |

## Acceptance criteria

### AC-CART-01: Added products appear in the cart

- **Given** the cart is empty
- **When** the user clicks Add to cart for Product A and Product B
- **Then** the cart badge shows `2`
- **And** the buttons for both products change to `Remove`
- **When** the user opens the cart
- **Then** the URL is `/cart.html`
- **And** the cart contains exactly 2 items: Product A ($29.99) and Product B ($9.99), each with quantity `1`

### AC-CART-02: Removing a product from the cart

- **Given** Product A and Product B are in the cart and the cart page is open
- **When** the user clicks Remove for Product A
- **Then** the cart contains exactly 1 item, Product B
- **And** the cart badge shows `1`

## Out of scope

- Cart persistence across logout/login.
- Quantity changes (not supported by the app).

## Known bugs

| AC | Bug | Status |
|----|-----|--------|
| _none yet_ | | |
