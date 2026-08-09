import { Page, Locator, expect } from '@playwright/test';

export class DashboardPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly analyticsLink: Locator;
  readonly logoutButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.heading = page.getByRole('heading', { level: 1 }).first();
    this.analyticsLink = page.getByRole('link', { name: 'Analytics' });
    this.logoutButton = page.getByRole('button', { name: 'Logout' });
  }

  async expectLoaded() {
    await expect(this.page).toHaveURL(/\/frontend\/?$/);
    await expect(this.heading).toBeVisible();
  }

  async logout() {
    await this.logoutButton.click();
  }
}