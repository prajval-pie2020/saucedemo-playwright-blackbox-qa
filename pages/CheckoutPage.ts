import { Page } from '@playwright/test';
import { CheckoutLocators } from '../locators/checkout.locators';
import { CustomerIdentity } from '../utils/syntheticData';

export class CheckoutPage {
  readonly locators: CheckoutLocators;

  constructor(private readonly page: Page) {
    this.locators = new CheckoutLocators(page);
  }

  async fillCustomerDetails(customer: CustomerIdentity) {
    await this.locators.firstNameInput().fill(customer.firstName);
    await this.locators.lastNameInput().fill(customer.lastName);
    await this.locators.postalCodeInput().fill(customer.postalCode);
  }

  async continue() {
    await this.locators.continueButton().click();
  }

  async finish() {
    await this.locators.finishButton().click();
  }

  async getMonetarySummary(): Promise<{ subtotal: number; tax: number; total: number }> {
    const parseAmount = (text: string) => Number(text.replace(/[^0-9.]/g, ''));
    const subtotalText = (await this.locators.subtotalLabel().textContent()) || '0';
    const taxText = (await this.locators.taxLabel().textContent()) || '0';
    const totalText = (await this.locators.totalLabel().textContent()) || '0';

    return {
      subtotal: parseAmount(subtotalText),
      tax: parseAmount(taxText),
      total: parseAmount(totalText),
    };
  }
}
