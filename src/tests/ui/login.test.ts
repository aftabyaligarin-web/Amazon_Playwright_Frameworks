import { test, expect } from '@playwright/test';
import { TestLogger } from '../../utils/logger';
import { config } from '../../utils/config';

test.describe('Amazon Login Suite', () => {
  test('should login with valid credentials @smoke @regression', async ({ page }) => {
    TestLogger.step('Test: Login with valid credentials');

    await test.step('Navigate to Amazon home page', async () => {
      await page.goto('/');
      await expect(page.locator('#nav-logo')).toBeVisible();
    });

    await test.step('Click account list to open sign-in', async () => {
      await page.locator('#nav-link-accountList').click();
      await expect(page.locator('#ap_email')).toBeVisible();
    });

    await test.step('Enter email and continue', async () => {
      await page.locator('#ap_email').fill(config.get('username') || 'test@example.com');
      await page.locator('#continue').click();
    });

    await test.step('Enter password and sign in', async () => {
      await page.locator('#ap_password').fill(config.get('password') || 'password');
      await page.locator('#signInSubmit').click();
    });

    await test.step('Verify successful login', async () => {
      await expect(page.locator('#nav-link-accountList')).toBeVisible();
      const title = await page.title();
      TestLogger.info(`Page title after login: ${title}`);
    });
  });

  test('should show error for invalid credentials @regression', async ({ page }) => {
    await page.goto('/ap/signin');
    await page.locator('#ap_email').fill('invalid@email.com');
    await page.locator('#continue').click();
    await page.locator('#ap_password').fill('wrongpassword');
    await page.locator('#signInSubmit').click();

    await expect(page.locator('#auth-error-message-box')).toBeVisible();
  });
});
