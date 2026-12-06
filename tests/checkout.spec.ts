import { test, expect } from '../fixtures/test';
import { customer, products, TAX_RATE } from '../data/checkout';

const round2 = (n: number) => Math.round(n * 100) / 100;

test.describe('Checkout', () => {
  test('CHK-001 end-to-end purchase with correct totals @smoke', async ({ loginAs, inventory, cart, checkout, page }) => {
    const basket = [products.backpack, products.bikeLight];

    await loginAs('standard');
    for (const p of basket) await inventory.add(p.id);
    await inventory.openCart();
    await cart.expectItems(basket.map((p) => p.name));

    await cart.checkout.click();
    await checkout.fill(customer);

    const expectedSubtotal = round2(basket.reduce((sum, p) => sum + p.price, 0));
    const expectedTax = round2(expectedSubtotal * TAX_RATE);
    const summary = await checkout.summary();
    expect(summary.subtotal).toBe(expectedSubtotal);
    expect(summary.tax).toBe(expectedTax);
    expect(summary.total).toBe(round2(expectedSubtotal + expectedTax));

    await checkout.finish();
    await expect(inventory.cartBadge).toBeHidden();
    await test.info().attach('order-complete', { body: await page.screenshot(), contentType: 'image/png' });
  });

  const required = [
    { id: 'CHK-002', field: 'first name', data: { firstName: '', lastName: 'L', postalCode: '1' }, msg: 'First Name is required' },
    { id: 'CHK-003', field: 'last name', data: { firstName: 'A', lastName: '', postalCode: '1' }, msg: 'Last Name is required' },
    { id: 'CHK-004', field: 'postal code', data: { firstName: 'A', lastName: 'L', postalCode: '' }, msg: 'Postal Code is required' },
  ];

  for (const c of required) {
    test(`${c.id} blocks checkout without ${c.field} @regression`, async ({ loginAs, inventory, cart, checkout }) => {
      await loginAs('standard');
      await inventory.add(products.backpack.id);
      await inventory.openCart();
      await cart.checkout.click();
      await checkout.fill(c.data);
      await expect(checkout.error).toContainText(c.msg);
    });
  }

  test('CHK-005 continue shopping keeps the cart @regression', async ({ loginAs, inventory, cart }) => {
    await loginAs('standard');
    await inventory.add(products.backpack.id);
    await inventory.openCart();
    await cart.continueShopping.click();
    await inventory.expectLoaded();
    await expect(inventory.cartBadge).toHaveText('1');
  });
});
