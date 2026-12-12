import { Page } from '@playwright/test';
import { InventoryLocators } from '../locators/inventory.locators';

export type SortOption = 'az' | 'za' | 'lohi' | 'hilo';

export class InventoryPage {
  readonly locators: InventoryLocators;

  constructor(private readonly page: Page) {
    this.locators = new InventoryLocators(page);
  }

  async sortBy(option: SortOption): Promise<void> {
    await this.locators.sortDropdown().selectOption(option);
  }

  async getProductNames(): Promise<string[]> {
    return this.locators.itemNames().allInnerTexts();
  }

  async getProductPrices(): Promise<number[]> {
    const rawPrices = await this.locators.itemPrices().allInnerTexts();
    return rawPrices.map((text) => Number(text.replace('$', '').trim()));
  }

  async getRenderedPrices(): Promise<number[]> {
    return this.getProductPrices();
  }

  async getCartBadgeCount(): Promise<number> {
    if ((await this.locators.cartBadge().count()) === 0) {
      return 0;
    }
    const text = await this.locators.cartBadge().innerText();
    return Number(text.trim());
  }

  async addProductToCart(productName: string): Promise<void> {
    await this.locators.addToCartButtonFor(productName).click();
  }

  async removeProductFromCart(productName: string): Promise<void> {
    await this.locators.removeButtonFor(productName).click();
  }

  async openProductDetails(productName: string): Promise<void> {
    await this.locators.productTitleLinkByName(productName).click();
  }

  async openCart(): Promise<void> {
    await this.locators.cartLink().click();
  }

  async resetAppState(): Promise<void> {
    await this.locators.burgerMenuButton().click();
    await this.locators.resetAppStateLink().click();
  }

  async logout(): Promise<void> {
    await this.locators.burgerMenuButton().click();
    await this.locators.logoutLink().click();
  }
}