import { Page } from '@playwright/test';

export class CheckoutLocators {
  constructor(private readonly page: Page) {}

  readonly firstNameInput = () => this.page.getByPlaceholder('First Name');
  readonly lastNameInput = () => this.page.getByPlaceholder('Last Name');
  readonly postalCodeInput = () => this.page.getByPlaceholder('Zip/Postal Code');
  readonly continueButton = () => this.page.getByRole('button', { name: 'Continue' });
  readonly finishButton = () => this.page.getByRole('button', { name: 'Finish' });
  readonly errorBanner = () => this.page.getByTestId('error');

  readonly overviewItemNames = () => this.page.getByTestId('inventory-item-name');
  readonly subtotalLabel = () => this.page.getByTestId('subtotal-label');
  readonly taxLabel = () => this.page.getByTestId('tax-label');
  readonly totalLabel = () => this.page.getByTestId('total-label');

  readonly completeHeader = () =>
    this.page.getByRole('heading', { name: 'Thank you for your order!' });
  readonly completeText = () => this.page.getByTestId('complete-text');
}
