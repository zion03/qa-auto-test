import { test, expect } from '../../fixtures';
import { invalidPassword, users } from '../../test-data/users';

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

  test('AC-LOGIN-02: wrong password is rejected', async ({ page, loginPage }) => {
    await loginPage.login(users.standard.username, invalidPassword);

    await expect(page).toHaveURL(/\/$/);
    await expect(loginPage.errorMessage).toHaveText(
      'Epic sadface: Username and password do not match any user in this service',
    );
  });

  test('AC-LOGIN-03: locked out user cannot log in', async ({ page, loginPage }) => {
    await loginPage.login(users.lockedOut.username, users.lockedOut.password);

    await expect(page).toHaveURL(/\/$/);
    await expect(loginPage.errorMessage).toHaveText('Epic sadface: Sorry, this user has been locked out.');
  });
});
