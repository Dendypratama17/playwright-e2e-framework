import { test, expect } from '../fixtures/test';
import { products } from '../data/checkout';

test.describe('Inventory', () => {
  test('INV-001 lists 6 products with name, price and image @smoke', async ({ loginAs, inventory }) => {
    await loginAs('standard');
    await expect(inventory.items).toHaveCount(6);
    for (const price of await inventory.prices()) expect(price).toBeGreaterThan(0);
  });

  const sorts = [
    { id: 'INV-002', option: 'az', label: 'name A to Z', key: 'names', dir: 1 },
    { id: 'INV-003', option: 'za', label: 'name Z to A', key: 'names', dir: -1 },
    { id: 'INV-004', option: 'lohi', label: 'price low to high', key: 'prices', dir: 1 },
    { id: 'INV-005', option: 'hilo', label: 'price high to low', key: 'prices', dir: -1 },
  ] as const;

  for (const s of sorts) {
    test(`${s.id} sorts by ${s.label} @regression`, async ({ loginAs, inventory }) => {
      await loginAs('standard');
      await inventory.sortBy(s.option);
      const values: (string | number)[] = s.key === 'names' ? await inventory.names() : await inventory.prices();
      const expected = [...values].sort((a, b) =>
        (typeof a === 'number' ? a - (b as number) : String(a).localeCompare(String(b))) * s.dir,
      );
      expect(values).toEqual(expected);
    });
  }

  test('INV-006 cart badge follows add and remove @smoke', async ({ loginAs, inventory }) => {
    await loginAs('standard');
    await expect(inventory.cartBadge).toBeHidden();
    await inventory.add(products.backpack.id);
    await inventory.add(products.bikeLight.id);
    await expect(inventory.cartBadge).toHaveText('2');
    await inventory.remove(products.backpack.id);
    await expect(inventory.cartBadge).toHaveText('1');
  });

  test('INV-007 cart survives a page reload @regression', async ({ loginAs, inventory, page }) => {
    await loginAs('standard');
    await inventory.add(products.boltTShirt.id);
    await page.reload();
    await expect(inventory.cartBadge).toHaveText('1');
  });
});

/**
 * Known defects seeded into the demo app. Each test asserts the CORRECT behaviour and is
 * marked test.fail(): it stays green while the bug exists and turns red the day the bug is
 * fixed, which tells us to remove the annotation and keep the test as a regression guard.
 */
test.describe('Known defects (problem_user)', () => {
  test('BUG-001 every product should have its own image @regression', async ({ loginAs, inventory }) => {
    test.fail(true, 'problem_user renders the same image for all six products');
    await loginAs('problem');
    const sources = await inventory.imageSources();
    expect(new Set(sources).size).toBe(sources.length);
  });

  test('BUG-002 sorting by price should reorder the list @regression', async ({ loginAs, inventory }) => {
    test.fail(true, 'problem_user ignores the sort selection');
    await loginAs('problem');
    await inventory.sortBy('lohi');
    const prices = await inventory.prices();
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });
});
