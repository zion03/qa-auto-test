import { test, expect } from '../../fixtures';
import { users } from '../../test-data/users';

// Spec: specs/ui/login.md
test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('AC-LOGIN-01: standard user logs in successfully', async ({ page, loginPage, inventoryPage }) => {
    await loginPage.login(users.standard.username, users.standard.password);

    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(inventoryPage.title).toHaveText('Products');
    await expect(loginPage.errorMessage).toBeHidden();
  });
});
