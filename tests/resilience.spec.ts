import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { envConfig } from '../utils/env.config';

test.describe('Negative and Resilience Coverage @regression', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(envConfig.username, envConfig.password);
  });

  test('validates required customer fields during checkout step one', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await inventoryPage.addProductToCart('Sauce Labs Backpack');
    await inventoryPage.openCart();
    await cartPage.proceedToCheckout();

    await checkoutPage.continue();
    await expect(checkoutPage.locators.errorBanner()).toHaveText('Error: First Name is required');

    await checkoutPage.locators.firstNameInput().fill('TestBuyer');
    await checkoutPage.continue();
    await expect(checkoutPage.locators.errorBanner()).toHaveText('Error: Last Name is required');

    await checkoutPage.locators.lastNameInput().fill('SyntheticQA');
    await checkoutPage.continue();
    await expect(checkoutPage.locators.errorBanner()).toHaveText('Error: Postal Code is required');
  });

  test('handles delayed script/asset delivery without fixed sleeps', async ({ page }) => {
    await page.route('**/*.{js,css}', async (route) => {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      await route.continue();
    });

    const inventoryPage = new InventoryPage(page);
    await page.reload();

    await expect(inventoryPage.locators.pageTitle()).toHaveText('Products');
    await inventoryPage.addProductToCart('Sauce Labs Fleece Jacket');
    await expect(inventoryPage.locators.shoppingCartBadge()).toHaveText('1');
  });

  test('documents empty cart checkout boundary behavior', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    await inventoryPage.openCart();
    await expect(cartPage.locators.cartItems()).toHaveCount(0);

    await cartPage.proceedToCheckout();
    await expect(page).toHaveURL(/\/checkout-step-one\.html$/);
  });
});
