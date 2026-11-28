import { Locator, Page } from '@playwright/test';

/**
 * Base for page objects. Locators use data-test attributes
 * via page.getByTestId() (testIdAttribute = 'data-test' in playwright.config.ts).
 * Holds the header elements shared by all logged-in pages.
 */
export abstract class BasePage {
  readonly cartBadge: Locator;
  readonly cartLink: Locator;
  readonly title: Locator;

  constructor(protected readonly page: Page) {
    this.cartBadge = page.getByTestId('shopping-cart-badge');
    this.cartLink = page.getByTestId('shopping-cart-link');
    this.title = page.getByTestId('title');
  }

  async open(path = '/'): Promise<void> {
    await this.page.goto(path);
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }
}
