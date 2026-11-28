# Product catalog

- **Area:** UI
- **Target:** https://www.saucedemo.com
- **Feature code:** `CATALOG`
- **Test file:** `tests/ui/catalog.spec.ts`

## Description

After login the user sees the product catalog (`/inventory.html`): a list of products, each with a name, description, price and an **Add to cart** button.

## Preconditions

- Logged in as `standard_user` and on `/inventory.html`.

## Test data

Expected catalog (`test-data/products.ts`, to be added):

| Name | Price |
|------|-------|
| Sauce Labs Backpack | $29.99 |
| Sauce Labs Bike Light | $9.99 |
| Sauce Labs Bolt T-Shirt | $15.99 |
| Sauce Labs Fleece Jacket | $49.99 |
| Sauce Labs Onesie | $7.99 |
| Test.allTheThings() T-Shirt (Red) | $15.99 |

## Locators (data-test)

| Element | data-test |
|---------|-----------|
| Product card | `inventory-item` |
| Product name | `inventory-item-name` |
| Product price | `inventory-item-price` |
| Product description | `inventory-item-desc` |
| Add to cart button | `add-to-cart-<product-slug>` (e.g. `add-to-cart-sauce-labs-backpack`) |

## Acceptance criteria

### AC-CATALOG-01: Catalog shows all products with name and price

- **Given** the user is on `/inventory.html`
- **When** the page has loaded
- **Then** exactly 6 product cards (`inventory-item`) are shown
- **And** the set of product names and prices equals the table in "Test data" (order not checked here)
- **And** every product card shows a non-empty description and an `Add to cart` button

## Out of scope

- Product images, product detail page.
- Sorting (see `specs/ui/sorting.md`).

## Known bugs

| AC | Bug | Status |
|----|-----|--------|
| _none yet_ | | |
