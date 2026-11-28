/** Checkout data, from specs/ui/checkout.md. */
export const customer = {
  firstName: 'John',
  lastName: 'Doe',
  postalCode: '12345',
} as const;

/** Expected overview labels for one Sauce Labs Backpack ($29.99, tax 8%). */
export const backpackTotals = {
  itemTotal: 'Item total: $29.99',
  tax: 'Tax: $2.40',
  total: 'Total: $32.39',
} as const;
