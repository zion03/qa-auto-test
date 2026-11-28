import { Page } from '@playwright/test';

/**
 * Minimal base for page objects. Locators use data-test attributes
 * via page.getByTestId() (testIdAttribute = 'data-test' in playwright.config.ts).
 */
export abstract class BasePage {
  constructor(protected readonly page: Page) {}

  async open(path = '/'): Promise<void> {
    await this.page.goto(path);
  }
}
