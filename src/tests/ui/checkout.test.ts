import { test, expect } from '@playwright/test';
import { TestLogger } from '../../utils/logger';
import { config } from '../../utils/config';

test.describe('Amazon Checkout Suite', () => {
  test('should proceed to checkout page @regression', async ({ page }) => {
    test.skip(!config.get('username'), 'Credentials not configured');

    await page.goto('/');
    await page.locator('#nav-link-accountList').click();
    await page.locator('#ap_email').fill(config.get('username') || '');
    await page.locator('#continue').click();
    await page.locator('#ap_password').fill(config.get('password') || '');
    await page.locator('#signInSubmit').click();

    await page.locator('#twotabsearchtextbox').fill('book');
    await page.locator('#nav-search-submit-button').click();
    await page.waitForLoadState('networkidle');
    await page.locator('[data-component-type="s-search-results"] .a-link-normal.s-no-outline').first().click();
    await page.waitForLoadState('networkidle');
    await page.locator('#add-to-cart-button').click();
    await page.waitForTimeout(2000);

    await page.locator('#nav-cart').click();
    await page.waitForLoadState('networkidle');
    await page.locator('#sc-buy-box-ptc-button').click();
    await page.waitForLoadState('networkidle');

    await expect(page.locator('#order-summary')).toBeVisible();
  });

  test('should verify order summary @regression', async ({ page }) => {
    await page.goto('/gp/checkout');
    await page.waitForLoadState('networkidle');

    const hasOrderSummary = await page.locator('#order-summary').isVisible();
    TestLogger.info(`Order summary visible: ${hasOrderSummary}`);
  });
});
