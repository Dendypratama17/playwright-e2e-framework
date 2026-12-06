import { expect, type Locator, type Page } from '@playwright/test';

export class CheckoutPage {
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly postalCode: Locator;
  readonly continueBtn: Locator;
  readonly finishBtn: Locator;
  readonly error: Locator;
  readonly subtotal: Locator;
  readonly tax: Locator;
  readonly total: Locator;
  readonly complete: Locator;

  constructor(private readonly page: Page) {
    this.firstName = page.getByTestId('firstName');
    this.lastName = page.getByTestId('lastName');
    this.postalCode = page.getByTestId('postalCode');
    this.continueBtn = page.getByTestId('continue');
    this.finishBtn = page.getByTestId('finish');
    this.error = page.getByTestId('error');
    this.subtotal = page.getByTestId('subtotal-label');
    this.tax = page.getByTestId('tax-label');
    this.total = page.getByTestId('total-label');
    this.complete = page.getByTestId('complete-header');
  }

  async fill(info: { firstName?: string; lastName?: string; postalCode?: string }) {
    if (info.firstName !== undefined) await this.firstName.fill(info.firstName);
    if (info.lastName !== undefined) await this.lastName.fill(info.lastName);
    if (info.postalCode !== undefined) await this.postalCode.fill(info.postalCode);
    await this.continueBtn.click();
  }

  private static money(text: string) {
    const m = text.match(/\$([\d.]+)/);
    if (!m) throw new Error(`No amount in "${text}"`);
    return Number(m[1]);
  }

  async summary() {
    return {
      subtotal: CheckoutPage.money(await this.subtotal.innerText()),
      tax: CheckoutPage.money(await this.tax.innerText()),
      total: CheckoutPage.money(await this.total.innerText()),
    };
  }

  async finish() {
    await this.finishBtn.click();
    await expect(this.complete).toHaveText('Thank you for your order!');
  }
}
