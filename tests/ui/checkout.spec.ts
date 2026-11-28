import { test, expect } from '../../fixtures';
import { products } from '../../test-data/products';
import { backpackTotals, customer } from '../../test-data/checkout';

// Spec: specs/ui/checkout.md
test.describe('Checkout', () => {
  test.beforeEach(async ({ page, loggedIn: inventory }) => {
    // Precondition: Product A in the cart, cart page open
    await inventory.addToCart(products.backpack.slug);
    await inventory.openCart();
    await expect(page).toHaveURL(/\/cart\.html$/);
  });

  test('AC-CHECKOUT-01: successful checkout with one product', async ({ page, cartPage, checkoutPage }) => {
    await cartPage.checkout();
    await checkoutPage.fillCustomerInfo(customer);
    await checkoutPage.continue();

    await expect(page).toHaveURL(/\/checkout-step-two\.html$/);
    await expect(checkoutPage.itemNames).toHaveText([products.backpack.name]);
    await expect(checkoutPage.itemTotal).toHaveText(backpackTotals.itemTotal);
    await expect(checkoutPage.tax).toHaveText(backpackTotals.tax);
    await expect(checkoutPage.total).toHaveText(backpackTotals.total);

    await checkoutPage.finish();

    await expect(page).toHaveURL(/\/checkout-complete\.html$/);
    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
    await expect(checkoutPage.cartBadge).toBeHidden();
  });

  test('AC-CHECKOUT-02: postal code is required', async ({ page, cartPage, checkoutPage }) => {
    await cartPage.checkout();
    await expect(page).toHaveURL(/\/checkout-step-one\.html$/);

    await checkoutPage.fillCustomerInfo({ firstName: customer.firstName, lastName: customer.lastName });
    await checkoutPage.continue();

    await expect(page).toHaveURL(/\/checkout-step-one\.html$/);
    await expect(checkoutPage.errorMessage).toHaveText('Error: Postal Code is required');
  });
});
