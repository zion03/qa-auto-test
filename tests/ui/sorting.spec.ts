import { test, expect } from '../../fixtures';
import { products } from '../../test-data/products';

// Spec: specs/ui/sorting.md
test.describe('Product sorting', () => {
  test('AC-SORT-01: sort by price, low to high', async ({ loggedIn: inventory }) => {
    await inventory.sortBy('lohi');

    await expect(inventory.itemNames.first()).toHaveText(products.onesie.name);
    const prices = await inventory.getPrices();
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
    expect(prices[0]).toBe(7.99);
    expect(prices[prices.length - 1]).toBe(49.99);
    await expect(inventory.itemNames.last()).toHaveText(products.fleeceJacket.name);
  });

  test('AC-SORT-02: sort by name, Z to A', async ({ loggedIn: inventory }) => {
    await inventory.sortBy('za');

    await expect(inventory.itemNames.first()).toHaveText(products.redTShirt.name);
    const names = await inventory.getNames();
    expect(names).toEqual([...names].sort().reverse());
    await expect(inventory.itemNames.last()).toHaveText(products.backpack.name);
  });
});
