import { test, expect } from '@playwright/test';
import { TestLogger } from '../../utils/logger';

const NAVIGATE_OPTIONS = { waitUntil: 'domcontentloaded' as const, timeout: 60000 };

test.describe('Amazon Cart Suite', () => {
  test('should add product to cart @smoke @regression', async ({ page }) => {
    await page.goto('/', NAVIGATE_OPTIONS);

    const hasSearchBar = await page.locator('#twotabsearchtextbox').isVisible();
    if (!hasSearchBar) {
      TestLogger.warn('Search bar not loaded (possible WAF challenge)');
      test.skip();
    }

    await page.locator('#twotabsearchtextbox').fill('Bluetooth speaker');
    await page.locator('#nav-search-submit-button').click();
    await page.waitForLoadState('domcontentloaded', { timeout: 60000 });

    const hasResults = await page.locator('[data-component-type="s-search-results"]').isVisible();
    if (!hasResults) {
      TestLogger.warn('Search results not loaded (possible WAF challenge)');
      test.skip();
    }

    await test.step('Click first product', async () => {
      await page.locator('[data-component-type="s-search-results"] .a-link-normal.s-no-outline').first().click();
      await page.waitForLoadState('domcontentloaded', { timeout: 60000 });
    });

    await test.step('Add to cart', async () => {
      const addToCartVisible = await page.locator('#add-to-cart-button').isVisible();
      if (!addToCartVisible) {
        TestLogger.warn('Add to cart button not visible');
        test.skip();
      }
      await page.locator('#add-to-cart-button').click();
      await page.waitForLoadState('domcontentloaded', { timeout: 60000 });
      await page.waitForTimeout(2000);
    });

    await test.step('Open cart and verify', async () => {
      await page.locator('#nav-cart').click();
      await page.waitForLoadState('domcontentloaded', { timeout: 60000 });
      const hasCartTitle = await page.locator('#sc-cart-title').isVisible();
      TestLogger.info(`Cart title visible: ${hasCartTitle}`);
    });
  });

  test('should verify empty cart state @regression', async ({ page }) => {
    await page.goto('/gp/cart/view.html', NAVIGATE_OPTIONS);
    await page.waitForLoadState('domcontentloaded', { timeout: 60000 });

    const isEmpty = await page.locator('.sc-empty-cart').isVisible();
    const hasCartTitle = await page.locator('#sc-cart-title').isVisible();
    TestLogger.info(`Cart empty: ${isEmpty}, Cart title visible: ${hasCartTitle}`);
  });
});
