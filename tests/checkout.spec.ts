import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { envConfig } from '../utils/env.config';
import { createSyntheticCustomer } from '../utils/syntheticData';

test.describe('End-to-End Checkout Journey @smoke', () => {
  test('completes checkout with zero runtime page errors or failed same-origin requests', async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    const failedSameOriginRequests: string[] = [];
    const appOrigin = new URL(envConfig.baseUrl).origin;

    page.on('pageerror', (err) => pageErrors.push(err.message));
    page.on('requestfailed', (req) => {
      const errorText = req.failure()?.errorText ?? '';
      const isNavigationAbort =
        errorText.includes('NS_BINDING_ABORTED') || errorText.includes('net::ERR_ABORTED');
      if (req.url().startsWith(appOrigin) && !isNavigationAbort) {
        failedSameOriginRequests.push(`${req.method()} ${req.url()} - ${errorText}`);
      }
    });
    page.on('response', (res) => {
      if (res.url().startsWith(appOrigin) && res.status() >= 400) {
        failedSameOriginRequests.push(`${res.status()} ${res.url()}`);
      }
    });

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    const itemOne = 'Sauce Labs Backpack';
    const itemTwo = 'Sauce Labs Onesie';

    await loginPage.goto();
    await loginPage.login(envConfig.username, envConfig.password);

    await inventoryPage.addProductToCart(itemOne);
    await inventoryPage.addProductToCart(itemTwo);
    await inventoryPage.openCart();

    await cartPage.proceedToCheckout();
    await expect(page).toHaveURL(/\/checkout-step-one\.html$/);

    const customer = createSyntheticCustomer();
    await checkoutPage.fillCustomerDetails(customer);
    await checkoutPage.continue();

    await expect(page).toHaveURL(/\/checkout-step-two\.html$/);
    await expect(checkoutPage.locators.overviewItemNames()).toHaveText([itemOne, itemTwo]);

    const { subtotal, tax, total } = await checkoutPage.getMonetarySummary();
    expect(Number((subtotal + tax).toFixed(2))).toBe(total);

    await checkoutPage.finish();
    await expect(page).toHaveURL(/\/checkout-complete\.html$/);
    await expect(checkoutPage.locators.completeHeader()).toBeVisible();
    await expect(checkoutPage.locators.completeText()).toContainText(
      'Your order has been dispatched'
    );

    expect(pageErrors, 'Expected no uncaught page errors').toEqual([]);
    expect(failedSameOriginRequests, 'Expected no failed same-origin requests').toEqual([]);
  });
});
