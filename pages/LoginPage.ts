import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;
  readonly incorrectPasswordError: Locator;
  readonly emailNotRegisteredError: Locator;

  constructor(page: Page) {
    this.page = page;

    this.emailInput = page.getByPlaceholder('example@gmail.com');
    this.passwordInput = page.getByPlaceholder('password');
    this.loginButton = page.getByRole('button', { name: 'Continue' });

    this.errorMessage = page.getByRole('status', { name: /.+/ })
      .or(page.getByRole('alert', { name: /.+/ }));
this.incorrectPasswordError = page.getByText(/incorrect password/i);
// Inside your pages/LoginPage.ts constructor
this.emailNotRegisteredError = page.getByText(/Email.*not registered/i).first();
  }

  async goto() {
    await this.page.goto('/frontend/login');
  }

  async login(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async expectLoginError(timeout = 5000) {
    await expect(this.errorMessage).toBeVisible({ timeout });
  }
}