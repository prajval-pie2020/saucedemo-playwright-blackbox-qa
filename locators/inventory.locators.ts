import { Page } from '@playwright/test';

export class InventoryLocators {
  constructor(private readonly page: Page) {}

  readonly pageTitle = () => this.page.getByTestId('title');
  readonly sortDropdown = () => this.page.getByTestId('product-sort-container');
  readonly inventoryItems = () => this.page.getByTestId('inventory-item');
  readonly itemNames = () => this.page.getByTestId('inventory-item-name');
  readonly itemPrices = () => this.page.getByTestId('inventory-item-price');
  readonly shoppingCartLink = () => this.page.getByTestId('shopping-cart-link');
  readonly shoppingCartBadge = () => this.page.getByTestId('shopping-cart-badge');

  readonly itemCardByName = (productName: string) =>
    this.inventoryItems().filter({
      has: this.page.getByTestId('inventory-item-name').filter({ hasText: productName }),
    });
}
