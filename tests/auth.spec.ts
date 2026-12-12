import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { envConfig } from '../utils/env.config';

test.describe('Authentication and Session Handling @smoke', () => {
  test('valid user signs in and reaches inventory page', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.goto();
    await loginPage.login(envConfig.username, envConfig.password);

    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page).toHaveTitle('Swag Labs');
    await expect(inventoryPage.locators.pageTitle()).toHaveText('Products');
  });

  test('invalid credentials show accessible error and block login', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login('invalid_user', 'wrong_password');

    await expect(page).toHaveURL(/\/$/);
    await expect(loginPage.locators.errorBanner()).toBeVisible();
    await expect(loginPage.locators.errorBanner()).toContainText(
      'Username and password do not match any user in this service'
    );
  });

  test('unauthenticated user is blocked from protected inventory route in a clean context', async ({
    browser,
  }) => {
    const cleanContext = await browser.newContext();
    const cleanPage = await cleanContext.newPage();
    const loginPage = new LoginPage(cleanPage);

    await cleanPage.goto('/inventory.html');

    await expect(cleanPage).toHaveURL(/\/$/);
    await expect(loginPage.locators.errorBanner()).toBeVisible();
    await expect(loginPage.locators.errorBanner()).toContainText(
      "You can only access '/inventory.html' when you are logged in."
    );

    await cleanContext.close();
  });
});
