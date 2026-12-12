import { Page } from '@playwright/test';

export class CartLocators {
  constructor(private readonly page: Page) {}

  readonly pageTitle = () => this.page.getByTestId('title');
  readonly cartItems = () => this.page.getByTestId('inventory-item');
  readonly cartItemNames = () => this.page.getByTestId('inventory-item-name');
  readonly checkoutButton = () => this.page.getByRole('button', { name: 'Checkout' });
  readonly continueShoppingButton = () =>
    this.page.getByRole('button', { name: 'Continue Shopping' });

  readonly cartItemByName = (productName: string) =>
    this.cartItems().filter({
      has: this.page.getByTestId('inventory-item-name').filter({ hasText: productName }),
    });
}
