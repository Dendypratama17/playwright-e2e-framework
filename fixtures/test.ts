import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { users, type UserKey } from '../data/users';

type Pages = {
  loginPage: LoginPage;
  inventory: InventoryPage;
  cart: CartPage;
  checkout: CheckoutPage;
  /** Logs in as the given demo user and lands on the inventory page. */
  loginAs: (user: UserKey) => Promise<void>;
};

export const test = base.extend<Pages>({
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  inventory: async ({ page }, use) => use(new InventoryPage(page)),
  cart: async ({ page }, use) => use(new CartPage(page)),
  checkout: async ({ page }, use) => use(new CheckoutPage(page)),
  loginAs: async ({ loginPage, inventory }, use) => {
    await use(async (user) => {
      await loginPage.open();
      await loginPage.login(users[user]);
      await inventory.expectLoaded();
    });
  },
});

export { expect };
