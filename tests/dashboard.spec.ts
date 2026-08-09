import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';

const EMAIL = process.env.TEST_EMAIL;
const PASSWORD = process.env.TEST_PASSWORD;

test.describe('Dashboard page', () => {
  test.beforeEach(async ({ page }) => {
    if (!EMAIL || !PASSWORD) {
      throw new Error('TEST_EMAIL / TEST_PASSWORD are missing. Create a .env file at the project root.');
    }
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(EMAIL, PASSWORD);
    await page.waitForURL(/\/frontend\/?$/);
  });

  test('loads successfully after login', async ({ page }) => {
    const dashboardPage = new DashboardPage(page);
    await dashboardPage.expectLoaded();
  });

  test('shows the sidebar navigation', async ({ page }) => {
    const dashboardPage = new DashboardPage(page);
    await expect(dashboardPage.analyticsLink).toBeVisible();
  });

  test('logout returns user to login page', async ({ page }) => {
    const dashboardPage = new DashboardPage(page);
    await dashboardPage.logout(); // direct sidebar button — no menu click needed
    await expect(page).toHaveURL(/login/i);
  });
});