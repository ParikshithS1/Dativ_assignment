import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';

const EMAIL = process.env.TEST_EMAIL;
const PASSWORD = process.env.TEST_PASSWORD;

test.beforeAll(() => {
  if (!EMAIL || !PASSWORD) {
    throw new Error(
      'TEST_EMAIL / TEST_PASSWORD are not set. Copy .env.example to .env in the project root and fill in real values.'
    );
  }
});

test.describe('Login page — positive validation', () => {
  test('renders the login form', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    await expect(loginPage.emailInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();
  });

  test('logs in successfully with valid credentials (ai3@dataviv.in)', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);

    await loginPage.goto();
    await loginPage.login(EMAIL!, PASSWORD!);

    await dashboardPage.expectLoaded();
  });
});

test.describe('Login page — negative validation', () => {
 test('rejects a valid email with the wrong password', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();

  await loginPage.login(EMAIL!, 'WrongPassword123!');

  // Target the text specifically inside the main form card element
  const inlineError = page.locator('form, .form-container, body').getByText('Incorrect Password!').first();
  
  await expect(inlineError).toBeVisible({ timeout: 10_000 });
  await expect(page).toHaveURL(/login/i);
});


  test('rejects a non-existent email', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();

  await loginPage.login('doesnotexist@dataviv.in', PASSWORD!);

  // This will now successfully match the first element without a strict mode error
  await expect(loginPage.emailNotRegisteredError).toBeVisible({ timeout: 10_000 });
  await expect(page).toHaveURL(/login/i);
});


  test('rejects a malformed email address', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    await loginPage.login('not-an-email', PASSWORD!);

    await expect(page).toHaveURL(/login/i);
  });

  test('rejects empty credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    await loginPage.loginButton.click();

    await expect(page).toHaveURL(/login/i);
  });

  test('rejects an empty password with a valid email', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    await loginPage.emailInput.fill(EMAIL!);
    await loginPage.loginButton.click();

    await expect(page).toHaveURL(/login/i);
  });
});