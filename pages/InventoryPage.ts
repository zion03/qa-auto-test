import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export type SortOption = 'az' | 'za' | 'lohi' | 'hilo';

/** SauceDemo product catalog (`/inventory.html`). */
export class InventoryPage extends BasePage {
  readonly items: Locator;
  readonly itemNames: Locator;
  readonly itemPrices: Locator;
  readonly sortDropdown: Locator;

  constructor(page: Page) {
    super(page);
    this.items = page.getByTestId('inventory-item');
    this.itemNames = page.getByTestId('inventory-item-name');
    this.itemPrices = page.getByTestId('inventory-item-price');
    this.sortDropdown = page.getByTestId('product-sort-container');
  }

  addToCartButton(slug: string): Locator {
    return this.page.getByTestId(`add-to-cart-${slug}`);
  }

  removeButton(slug: string): Locator {
    return this.page.getByTestId(`remove-${slug}`);
  }

  async addToCart(slug: string): Promise<void> {
    await this.addToCartButton(slug).click();
  }

  async sortBy(option: SortOption): Promise<void> {
    await this.sortDropdown.selectOption(option);
  }

  async getNames(): Promise<string[]> {
    return this.itemNames.allTextContents();
  }

  /** Displayed prices as numbers ("$29.99" -> 29.99). */
  async getPrices(): Promise<number[]> {
    const texts = await this.itemPrices.allTextContents();
    return texts.map((t) => Number(t.replace('$', '')));
  }

  /** Name, price and description text of each product card, in display order. */
  async getCards(): Promise<{ name: string; price: string; description: string }[]> {
    const cards = await this.items.all();
    return Promise.all(
      cards.map(async (card) => ({
        name: (await card.getByTestId('inventory-item-name').textContent()) ?? '',
        price: (await card.getByTestId('inventory-item-price').textContent()) ?? '',
        description: (await card.getByTestId('inventory-item-desc').textContent()) ?? '',
      })),
    );
  }
}
