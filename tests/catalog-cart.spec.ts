import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { envConfig } from '../utils/env.config';

test.describe('Product Discovery and Cart Management @regression', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(envConfig.username, envConfig.password);
  });

  test('sorts products by price low-to-high and high-to-low numerically', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);

    await inventoryPage.sortBy('lohi');
    const lowToHighPrices = await inventoryPage.getRenderedPrices();
    const expectedAsc = [...lowToHighPrices].sort((a, b) => a - b);
    expect(lowToHighPrices).toEqual(expectedAsc);

    await inventoryPage.sortBy('hilo');
    const highToLowPrices = await inventoryPage.getRenderedPrices();
    const expectedDesc = [...highToLowPrices].sort((a, b) => b - a);
    expect(highToLowPrices).toEqual(expectedDesc);
  });

  test('adds two named products and removes one updating cart badge and contents', async ({
    page,
  }) => {
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    const productA = 'Sauce Labs Backpack';
    const productB = 'Sauce Labs Bike Light';

    await inventoryPage.addProductToCart(productA);
    await inventoryPage.addProductToCart(productB);
    await expect(inventoryPage.locators.shoppingCartBadge()).toHaveText('2');

    await inventoryPage.openCart();
    await expect(page).toHaveURL(/\/cart\.html$/);
    expect(await cartPage.getCartItemNames()).toEqual([productA, productB]);

    await cartPage.removeItem(productB);
    await expect(inventoryPage.locators.shoppingCartBadge()).toHaveText('1');
    expect(await cartPage.getCartItemNames()).toEqual([productA]);
  });
});
