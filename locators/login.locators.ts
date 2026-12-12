import { Page } from '@playwright/test';

export class LoginLocators {
  constructor(private readonly page: Page) {}

  readonly usernameInput = () => this.page.getByPlaceholder('Username');
  readonly passwordInput = () => this.page.getByPlaceholder('Password');
  readonly loginButton = () => this.page.getByRole('button', { name: 'Login' });
  readonly errorBanner = () => this.page.getByTestId('error');
}
