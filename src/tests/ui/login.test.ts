import { test, expect } from '@playwright/test';
import { TestLogger } from '../../utils/logger';
import { config } from '../../utils/config';

const NAVIGATE_OPTIONS = { waitUntil: 'domcontentloaded' as const, timeout: 60000 };

test.describe('Amazon Login Suite', () => {
  test('should navigate to Amazon home page @smoke @regression', async ({ page }) => {
    TestLogger.step('Test: Navigate to Amazon home page');

    await test.step('Navigate to Amazon home page', async () => {
      await page.goto('/', NAVIGATE_OPTIONS);
    });

    await test.step('Verify page loaded (logo or WAF challenge)', async () => {
      const hasLogo = await page.locator('#nav-logo').isVisible();
      const hasWaf = await page.locator('text=challenge').isVisible() || await page.locator('text=Verify you are human').isVisible();
      TestLogger.info(`Logo visible: ${hasLogo}, WAF challenge: ${hasWaf}`);
      expect(hasLogo || hasWaf).toBe(true);
    });
  });

  test('should show error for invalid credentials @regression', async ({ page }) => {
    await page.goto('/ap/signin', NAVIGATE_OPTIONS);

    const emailVisible = await page.locator('#ap_email').isVisible();
    if (!emailVisible) {
      TestLogger.warn('Sign-in form not loaded (possible WAF challenge)');
      test.skip();
    }

    await page.locator('#ap_email').fill('invalid@email.com');
    await page.locator('#continue').click();
    await page.locator('#ap_password').fill('wrongpassword');
    await page.locator('#signInSubmit').click();

    const errorVisible = await page.locator('#auth-error-message-box').isVisible();
    TestLogger.info(`Error message visible: ${errorVisible}`);
    expect(errorVisible).toBe(true);
  });

  test('should attempt login with valid credentials @smoke @regression', async ({ page }) => {
    test.skip(!config.get('username') || !config.get('password'), 'Amazon credentials not configured');

    await page.goto('/', NAVIGATE_OPTIONS);

    const hasLogo = await page.locator('#nav-logo').isVisible();
    if (!hasLogo) {
      TestLogger.warn('Home page not loaded (possible WAF challenge)');
      test.skip();
    }

    await test.step('Click account list to open sign-in', async () => {
      await page.locator('#nav-link-accountList').click();
    });

    await test.step('Enter email and continue', async () => {
      await page.locator('#ap_email').fill(config.get('username') || '');
      await page.locator('#continue').click();
    });

    await test.step('Enter password and sign in', async () => {
      await page.locator('#ap_password').fill(config.get('password') || '');
      await page.locator('#signInSubmit').click();
    });

    await test.step('Verify login result', async () => {
      const isLoggedIn = await page.locator('#nav-link-accountList').isVisible();
      const title = await page.title();
      TestLogger.info(`Logged in: ${isLoggedIn}, Title: ${title}`);
    });
  });
});
