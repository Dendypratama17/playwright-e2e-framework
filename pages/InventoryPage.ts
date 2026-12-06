import { expect, type Locator, type Page } from '@playwright/test';

export type SortOption = 'az' | 'za' | 'lohi' | 'hilo';

export class InventoryPage {
  readonly title: Locator;
  readonly items: Locator;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;
  readonly sort: Locator;

  constructor(private readonly page: Page) {
    this.title = page.getByTestId('title');
    this.items = page.getByTestId('inventory-item');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
    this.cartLink = page.getByTestId('shopping-cart-link');
    this.sort = page.getByTestId('product-sort-container');
  }

  async expectLoaded() {
    await expect(this.page).toHaveURL(/inventory\.html/);
    await expect(this.title).toHaveText('Products');
  }

  async add(productId: string) {
    await this.page.getByTestId(`add-to-cart-${productId}`).click();
  }

  async remove(productId: string) {
    await this.page.getByTestId(`remove-${productId}`).click();
  }

  async sortBy(option: SortOption) {
    await this.sort.selectOption(option);
  }

  async names() {
    return this.page.getByTestId('inventory-item-name').allTextContents();
  }

  async prices() {
    const raw = await this.page.getByTestId('inventory-item-price').allTextContents();
    return raw.map((p) => Number(p.replace('$', '')));
  }

  async imageSources() {
    return this.page.locator('.inventory_item_img img').evaluateAll((imgs) =>
      imgs.map((img) => (img as HTMLImageElement).getAttribute('src') ?? ''),
    );
  }

  async openCart() {
    await this.cartLink.click();
  }
}
