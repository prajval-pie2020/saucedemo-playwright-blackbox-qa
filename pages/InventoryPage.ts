import { Page } from '@playwright/test';
import { InventoryLocators } from '../locators/inventory.locators';

export type SortOption = 'az' | 'za' | 'lohi' | 'hilo';

export class InventoryPage {
  readonly locators: InventoryLocators;

  constructor(private readonly page: Page) {
    this.locators = new InventoryLocators(page);
  }

  async sortBy(option: SortOption) {
    await this.locators.sortDropdown().selectOption(option);
  }

  async getRenderedPrices(): Promise<number[]> {
    const rawPrices = await this.locators.itemPrices().allTextContents();
    return rawPrices.map((text) => Number(text.replace(/[^0-9.]/g, '')));
  }

  async addProductToCart(productName: string) {
    const card = this.locators.itemCardByName(productName);
    await card.getByRole('button', { name: 'Add to cart' }).click();
  }

  async removeProductFromCart(productName: string) {
    const card = this.locators.itemCardByName(productName);
    await card.getByRole('button', { name: 'Remove' }).click();
  }

  async openCart() {
    await this.locators.shoppingCartLink().click();
  }
}
