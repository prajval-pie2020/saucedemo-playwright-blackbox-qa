import { Page } from '@playwright/test';

export class ProductDetailsLocators {
  constructor(private readonly page: Page) {}

  readonly backToProductsButton = () => this.page.getByTestId('back-to-products');
  readonly itemName = () => this.page.getByTestId('inventory-item-name');
  readonly itemDescription = () => this.page.getByTestId('inventory-item-desc');
  readonly itemPrice = () => this.page.getByTestId('inventory-item-price');
  readonly addToCartButton = () => this.page.getByRole('button', { name: 'Add to cart' });
  readonly removeButton = () => this.page.getByRole('button', { name: 'Remove' });
}