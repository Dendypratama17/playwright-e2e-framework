import { expect, type Locator, type Page } from '@playwright/test';

export class CartPage {
  readonly rows: Locator;
  readonly checkout: Locator;
  readonly continueShopping: Locator;

  constructor(private readonly page: Page) {
    this.rows = page.getByTestId('inventory-item');
    this.checkout = page.getByTestId('checkout');
    this.continueShopping = page.getByTestId('continue-shopping');
  }

  async expectItems(names: string[]) {
    await expect(this.page).toHaveURL(/cart\.html/);
    await expect(this.page.getByTestId('inventory-item-name')).toHaveText(names);
  }
}
