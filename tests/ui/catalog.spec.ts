import { test, expect } from '../../fixtures';
import { allProducts } from '../../test-data/products';

// Spec: specs/ui/catalog.md
test.describe('Product catalog', () => {
  test('AC-CATALOG-01: catalog shows all products with name and price', async ({ loggedIn: inventory }) => {
    await expect(inventory.items).toHaveCount(6);

    const cards = await inventory.getCards();
    const byName = (a: { name: string }, b: { name: string }) => a.name.localeCompare(b.name);
    expect(cards.map(({ name, price }) => ({ name, price })).sort(byName)).toEqual(
      allProducts.map(({ name, price }) => ({ name, price })).sort(byName),
    );

    for (const card of cards) {
      expect(card.description.trim(), `description of "${card.name}"`).not.toBe('');
    }
    for (const product of allProducts) {
      await expect(inventory.addToCartButton(product.slug)).toHaveText('Add to cart');
    }
  });
});
