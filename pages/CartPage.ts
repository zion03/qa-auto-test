import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

/** SauceDemo cart (`/cart.html`). */
export class CartPage extends BasePage {
  readonly items: Locator;
  readonly checkoutButton: Locator;

  constructor(page: Page) {
    super(page);
    this.items = page.getByTestId('inventory-item');
    this.checkoutButton = page.getByTestId('checkout');
  }

  /** Name, price and quantity of each cart item, in display order. */
  async getItems(): Promise<{ name: string; price: string; quantity: string }[]> {
    const rows = await this.items.all();
    return Promise.all(
      rows.map(async (row) => ({
        name: (await row.getByTestId('inventory-item-name').textContent()) ?? '',
        price: (await row.getByTestId('inventory-item-price').textContent()) ?? '',
        quantity: (await row.getByTestId('item-quantity').textContent()) ?? '',
      })),
    );
  }

  async remove(slug: string): Promise<void> {
    await this.page.getByTestId(`remove-${slug}`).click();
  }

  async checkout(): Promise<void> {
    await this.checkoutButton.click();
  }
}
