import { Page } from '@playwright/test';
import { CartLocators } from '../locators/cart.locators';

export class CartPage {
  readonly locators: CartLocators;

  constructor(private readonly page: Page) {
    this.locators = new CartLocators(page);
  }

  async getCartItemNames(): Promise<string[]> {
    return this.locators.cartItemNames().allTextContents();
  }

  async removeItem(productName: string) {
    const item = this.locators.cartItemByName(productName);
    await item.getByRole('button', { name: 'Remove' }).click();
  }

  async proceedToCheckout() {
    await this.locators.checkoutButton().click();
  }
}
