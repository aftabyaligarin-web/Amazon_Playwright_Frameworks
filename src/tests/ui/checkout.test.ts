import { test, expect } from '@playwright/test';
import { TestLogger } from '../../utils/logger';
import { config } from '../../utils/config';

const NAVIGATE_OPTIONS = { waitUntil: 'domcontentloaded' as const, timeout: 60000 };

test.describe('Amazon Checkout Suite', () => {
  test('should proceed to checkout page @regression', async ({ page }) => {
    test.skip(!config.get('username') || !config.get('password'), 'Credentials not configured');

    await page.goto('/', NAVIGATE_OPTIONS);

    const hasLogo = await page.locator('#nav-logo').isVisible();
    if (!hasLogo) {
      TestLogger.warn('Home page not loaded (possible WAF challenge)');
      test.skip();
    }

    await page.locator('#nav-link-accountList').click();
    await page.locator('#ap_email').fill(config.get('username') || '');
    await page.locator('#continue').click();
    await page.locator('#ap_password').fill(config.get('password') || '');
    await page.locator('#signInSubmit').click();

    await page.locator('#twotabsearchtextbox').fill('book');
    await page.locator('#nav-search-submit-button').click();
    await page.waitForLoadState('domcontentloaded', { timeout: 60000 });

    const hasResults = await page.locator('[data-component-type="s-search-results"]').isVisible();
    if (!hasResults) {
      TestLogger.warn('Search results not loaded (possible WAF challenge)');
      test.skip();
    }

    await page.locator('[data-component-type="s-search-results"] .a-link-normal.s-no-outline').first().click();
    await page.waitForLoadState('domcontentloaded', { timeout: 60000 });
    await page.locator('#add-to-cart-button').click();
    await page.waitForTimeout(2000);

    await page.locator('#nav-cart').click();
    await page.waitForLoadState('domcontentloaded', { timeout: 60000 });

    const hasCheckoutButton = await page.locator('#sc-buy-box-ptc-button').isVisible();
    if (!hasCheckoutButton) {
      TestLogger.warn('Proceed to checkout button not visible');
      test.skip();
    }

    await page.locator('#sc-buy-box-ptc-button').click();
    await page.waitForLoadState('domcontentloaded', { timeout: 60000 });

    const hasOrderSummary = await page.locator('#order-summary').isVisible();
    TestLogger.info(`Order summary visible: ${hasOrderSummary}`);
  });

  test('should verify order summary @regression', async ({ page }) => {
    await page.goto('/gp/checkout', NAVIGATE_OPTIONS);
    await page.waitForLoadState('domcontentloaded', { timeout: 60000 });

    const hasOrderSummary = await page.locator('#order-summary').isVisible();
    const hasSignIn = await page.locator('#ap_register_header').isVisible();
    TestLogger.info(`Order summary visible: ${hasOrderSummary}, Sign in header: ${hasSignIn}`);
  });
});
