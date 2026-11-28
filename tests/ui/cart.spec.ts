import { test, expect } from '../../fixtures';
import { products } from '../../test-data/products';

const productA = products.backpack;
const productB = products.bikeLight;

// Spec: specs/ui/cart.md
test.describe('Shopping cart', () => {
  test('AC-CART-01: added products appear in the cart', async ({ page, loggedIn: inventory, cartPage }) => {
    await inventory.addToCart(productA.slug);
    await inventory.addToCart(productB.slug);

    await expect(inventory.cartBadge).toHaveText('2');
    await expect(inventory.removeButton(productA.slug)).toHaveText('Remove');
    await expect(inventory.removeButton(productB.slug)).toHaveText('Remove');

    await inventory.openCart();
    await expect(page).toHaveURL(/\/cart\.html$/);
    await expect(cartPage.items).toHaveCount(2);
    expect(await cartPage.getItems()).toEqual([
      { name: productA.name, price: productA.price, quantity: '1' },
      { name: productB.name, price: productB.price, quantity: '1' },
    ]);
  });

  test('AC-CART-02: removing a product from the cart', async ({ loggedIn: inventory, cartPage }) => {
    await inventory.addToCart(productA.slug);
    await inventory.addToCart(productB.slug);
    await inventory.openCart();
    await expect(cartPage.items).toHaveCount(2);

    await cartPage.remove(productA.slug);

    await expect(cartPage.items).toHaveCount(1);
    expect((await cartPage.getItems()).map((i) => i.name)).toEqual([productB.name]);
    await expect(cartPage.cartBadge).toHaveText('1');
  });
});
