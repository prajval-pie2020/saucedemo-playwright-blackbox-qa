import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { ProductDetailsPage } from '../pages/ProductDetailsPage';
import { CartPage } from '../pages/CartPage';
import { envConfig } from '../utils/env.config';

test.describe('Extended E-Commerce & Session Journeys @regression', () => {
  test('navigates to product details page, updates cart, and syncs back to inventory', async ({
    page,
  }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const pdp = new ProductDetailsPage(page);

    const targetProduct = 'Sauce Labs Backpack';

    await loginPage.goto();
    await loginPage.login(envConfig.username, envConfig.password);

    await inventoryPage.openProductDetails(targetProduct);
    await expect(page).toHaveURL(/\/inventory-item\.html\?id=\d+$/);
    await expect(pdp.locators.itemName()).toHaveText(targetProduct);
    await expect(pdp.locators.itemPrice()).toHaveText('$29.99');

    await pdp.addToCart();
    await expect(pdp.locators.removeButton()).toBeVisible();
    await expect(inventoryPage.locators.cartBadge()).toHaveText('1');

    await pdp.backToProducts();
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(inventoryPage.locators.removeButtonFor(targetProduct)).toBeVisible();
  });

  test('sorts products alphabetically from Z to A and back to A to Z', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.goto();
    await loginPage.login(envConfig.username, envConfig.password);

    await inventoryPage.sortBy('za');
    const namesDesc = await inventoryPage.getProductNames();
    const expectedDesc = [...namesDesc].sort((a, b) => b.localeCompare(a));
    expect(namesDesc).toEqual(expectedDesc);

    await inventoryPage.sortBy('az');
    const namesAsc = await inventoryPage.getProductNames();
    const expectedAsc = [...namesAsc].sort((a, b) => a.localeCompare(b));
    expect(namesAsc).toEqual(expectedAsc);
  });

  test('persists cart items across browser reload and clears badge on Reset App State', async ({
    page,
  }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    await loginPage.goto();
    await loginPage.login(envConfig.username, envConfig.password);

    await inventoryPage.addProductToCart('Sauce Labs Fleece Jacket');
    await inventoryPage.addProductToCart('Sauce Labs Onesie');
    await expect(inventoryPage.locators.cartBadge()).toHaveText('2');

    await page.reload();
    await expect(inventoryPage.locators.cartBadge()).toHaveText('2');

    await inventoryPage.openCart();
    await expect(cartPage.locators.cartItemNames()).toHaveText([
      'Sauce Labs Fleece Jacket',
      'Sauce Labs Onesie',
    ]);

    await inventoryPage.resetAppState();
    await expect(inventoryPage.locators.cartBadge()).toHaveCount(0);
  });

  test('logs out via sidebar menu and revokes access to protected inventory route', async ({
    page,
  }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.goto();
    await loginPage.login(envConfig.username, envConfig.password);

    await inventoryPage.logout();
    await expect(page).toHaveURL(/\/$/);
    await expect(loginPage.locators.loginButton()).toBeVisible();

    await page.goto('/inventory.html');
    await expect(page).toHaveURL(/\/$/);
    await expect(loginPage.locators.errorBanner()).toContainText(
      "You can only access '/inventory.html' when you are logged in."
    );
  });

  test('blocks locked_out_user with an explicit account lock message', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login('locked_out_user', envConfig.password);

    await expect(page).toHaveURL(/\/$/);
    await expect(loginPage.locators.errorBanner()).toContainText(
      'Sorry, this user has been locked out.'
    );
  });

  test('verifies all catalog product images load with non-zero naturalWidth for standard_user', async ({
    page,
  }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login(envConfig.username, envConfig.password);

    const images = page.locator('.inventory_item_img img');
    const count = await images.count();
    expect(count).toBeGreaterThan(0);

    for (let i = 0; i < count; i++) {
      const img = images.nth(i);
      await img.scrollIntoViewIfNeeded();
      await expect
        .poll(
          async () =>
            img.evaluate(
              (el: HTMLImageElement) => el.complete && el.naturalWidth > 0
            ),
          { message: `Expected product image ${i} to decode with non-zero naturalWidth` }
        )
        .toBe(true);
    }
  });
});