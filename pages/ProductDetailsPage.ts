import { Page } from '@playwright/test';
import { ProductDetailsLocators } from '../locators/productDetails.locators';

export class ProductDetailsPage {
  readonly locators: ProductDetailsLocators;

  constructor(private readonly page: Page) {
    this.locators = new ProductDetailsLocators(page);
  }

  async addToCart(): Promise<void> {
    await this.locators.addToCartButton().click();
  }

  async removeFromCart(): Promise<void> {
    await this.locators.removeButton().click();
  }

  async backToProducts(): Promise<void> {
    await this.locators.backToProductsButton().click();
  }
}