import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { CreateCategoryModal } from '../pages/CreateCategoryModal';

const EMAIL = process.env.TEST_EMAIL;
const PASSWORD = process.env.TEST_PASSWORD;

test.describe('Create Category', () => {
  test.beforeEach(async ({ page }) => {
    if (!EMAIL || !PASSWORD) {
      throw new Error('TEST_EMAIL / TEST_PASSWORD are missing. Create a .env file at the project root.');
    }
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(EMAIL, PASSWORD);
    await page.waitForURL(/\/frontend\/?$/);
  });

  test('creates a new category with a unique name and NLP as the AI field', async ({ page }) => {
    const categoryModal = new CreateCategoryModal(page);
    const categoryName = `Demo-${Date.now()}`;

    await categoryModal.createCategory(categoryName, 'NLP');

    // Verify the newly created category card/button is visible on the dashboard
    await expect(page.getByRole('button', { name: categoryName, exact: true })).toBeVisible({ timeout: 5000 });
  });
});