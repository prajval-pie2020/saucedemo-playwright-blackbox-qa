import { Page } from '@playwright/test';

export class InventoryLocators {
  constructor(private readonly page: Page) {}

  readonly pageTitle = () => this.page.getByTestId('title');
  readonly sortDropdown = () => this.page.getByTestId('product-sort-container');
  readonly inventoryItems = () => this.page.getByTestId('inventory-item');
  readonly itemNames = () => this.page.getByTestId('inventory-item-name');
  readonly itemPrices = () => this.page.getByTestId('inventory-item-price');
  readonly cartBadge = () => this.page.getByTestId('shopping-cart-badge');
  readonly shoppingCartBadge = () => this.cartBadge();
  readonly cartLink = () => this.page.getByTestId('shopping-cart-link');
  readonly burgerMenuButton = () => this.page.getByRole('button', { name: 'Open Menu' });
  readonly logoutLink = () => this.page.getByTestId('logout-sidebar-link');
  readonly resetAppStateLink = () => this.page.getByTestId('reset-sidebar-link');

  readonly productCardByName = (productName: string) =>
    this.inventoryItems().filter({
      has: this.page.getByTestId('inventory-item-name').filter({ hasText: productName }),
    });

  readonly productTitleLinkByName = (productName: string) =>
    this.page.getByTestId('inventory-item-name').filter({ hasText: productName });

  readonly addToCartButtonFor = (productName: string) =>
    this.productCardByName(productName).getByRole('button', { name: 'Add to cart' });

  readonly removeButtonFor = (productName: string) =>
    this.productCardByName(productName).getByRole('button', { name: 'Remove' });
}