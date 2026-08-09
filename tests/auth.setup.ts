import { test as setup } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

const authFile = 'playwright/.auth/user.json';

setup('authenticate', async ({ page }) => {
  const email = process.env.TEST_EMAIL;
  const password = process.env.TEST_PASSWORD;

  if (!email || !password) {
    throw new Error(
      'TEST_EMAIL / TEST_PASSWORD are missing. Create a .env file at the project root ' +
      '(copy .env.example) with real values.'
    );
  }

  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(email, password);

  await page.waitForURL(/^(?!.*login).*$/, { timeout: 10_000 });
  await page.context().storageState({ path: authFile });
});