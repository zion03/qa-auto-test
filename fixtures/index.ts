import { test as base, expect } from '@playwright/test';

/**
 * Shared fixtures. Extend here (page objects, API clients, auth helpers)
 * and import `test` / `expect` from this file in specs instead of '@playwright/test'.
 */
type Fixtures = Record<string, never>;

export const test = base.extend<Fixtures>({});
export { expect };
