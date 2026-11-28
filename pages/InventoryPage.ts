import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

/** SauceDemo product catalog (`/inventory.html`). */
export class InventoryPage extends BasePage {
  readonly title: Locator;

  constructor(page: Page) {
    super(page);
    this.title = page.getByTestId('title');
  }
}
