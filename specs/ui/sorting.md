# Product sorting

- **Area:** UI
- **Target:** https://www.saucedemo.com
- **Feature code:** `SORT`
- **Test file:** `tests/ui/sorting.spec.ts`

## Description

The catalog has a sort dropdown with four options. Choosing an option reorders the product list immediately.

| Option label | Option value |
|--------------|--------------|
| Name (A to Z) (default) | `az` |
| Name (Z to A) | `za` |
| Price (low to high) | `lohi` |
| Price (high to low) | `hilo` |

## Preconditions

- Logged in as `standard_user` and on `/inventory.html`.

## Locators (data-test)

| Element | data-test |
|---------|-----------|
| Sort dropdown | `product-sort-container` |
| Product name | `inventory-item-name` |
| Product price | `inventory-item-price` |

## Acceptance criteria

The expected order is computed in the test from the displayed values (not hardcoded), and the first item is also checked against a fixed value.

### AC-SORT-01: Sort by price, low to high

- **Given** the user is on the catalog
- **When** the user selects `lohi` in the sort dropdown
- **Then** the displayed prices are in non-decreasing numeric order
- **And** the first product is `Sauce Labs Onesie` ($7.99) and the last is `Sauce Labs Fleece Jacket` ($49.99)

### AC-SORT-02: Sort by name, Z to A

- **Given** the user is on the catalog
- **When** the user selects `za` in the sort dropdown
- **Then** the displayed product names are in descending alphabetical order
- **And** the first product is `Test.allTheThings() T-Shirt (Red)` and the last is `Sauce Labs Backpack`

## Out of scope

- `az` and `hilo` (same mechanism; can be added as data-driven cases later).
- Sort persistence after navigation.

## Known bugs

| AC | Bug | Status |
|----|-----|--------|
| _none yet_ | | |
