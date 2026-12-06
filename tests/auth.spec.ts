import { test, expect } from '../fixtures/test';
import { users } from '../data/users';

test.describe('Authentication', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
  });

  test('AUTH-001 standard user can log in @smoke', async ({ loginPage, inventory }) => {
    await loginPage.login(users.standard);
    await inventory.expectLoaded();
  });

  test('AUTH-002 locked-out user sees a clear error @regression', async ({ loginPage, page }) => {
    await loginPage.login(users.lockedOut);
    await loginPage.expectError('Sorry, this user has been locked out.');
    await expect(page).not.toHaveURL(/inventory/);
  });

  const invalid = [
    { id: 'AUTH-003', name: 'empty username', user: '', pass: 'secret_sauce', msg: 'Username is required' },
    { id: 'AUTH-004', name: 'empty password', user: users.standard, pass: '', msg: 'Password is required' },
    { id: 'AUTH-005', name: 'wrong password', user: users.standard, pass: 'wrong', msg: 'do not match any user' },
    { id: 'AUTH-006', name: 'unknown user', user: 'nobody', pass: 'secret_sauce', msg: 'do not match any user' },
  ];

  for (const c of invalid) {
    test(`${c.id} rejects ${c.name} @regression`, async ({ loginPage }) => {
      await loginPage.login(c.user, c.pass);
      await loginPage.expectError(c.msg);
    });
  }

  test('AUTH-007 protected page redirects to login when signed out @regression', async ({ page, loginPage }) => {
    await page.goto('/inventory.html');
    await expect(loginPage.submit).toBeVisible();
    await loginPage.expectError("You can only access '/inventory.html' when you are logged in.");
  });

  test('AUTH-008 logout clears the session @regression', async ({ loginPage, inventory, page }) => {
    await loginPage.login(users.standard);
    await inventory.expectLoaded();
    await page.getByRole('button', { name: 'Open Menu' }).click();
    await page.getByTestId('logout-sidebar-link').click();
    await expect(loginPage.submit).toBeVisible();
    await page.goBack();
    await expect(page).not.toHaveURL(/inventory/);
  });
});
