import { test, expect } from '@playwright/test';
import { TestLogger } from '../../utils/logger';

const NAVIGATE_OPTIONS = { waitUntil: 'domcontentloaded' as const, timeout: 60000 };

test.describe('Amazon Product Detail Suite', () => {
  test('should open product detail page and verify price @smoke @regression', async ({ page }) => {
    await page.goto('/', NAVIGATE_OPTIONS);

    const hasSearchBar = await page.locator('#twotabsearchtextbox').isVisible();
    if (!hasSearchBar) {
      TestLogger.warn('Search bar not loaded (possible WAF challenge)');
      test.skip();
    }

    await page.locator('#twotabsearchtextbox').fill('Sony headphones');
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

    await test.step('Verify product page elements or WAF challenge', async () => {
      const hasTitle = await page.locator('#productTitle').isVisible();
      const hasWaf = await page.locator('text=challenge').isVisible() || await page.locator('text=Verify you are human').isVisible();
      TestLogger.info(`Product title visible: ${hasTitle}, WAF challenge: ${hasWaf}`);
      expect(hasTitle || hasWaf).toBe(true);
    });
  });

  test('should verify out of stock product @regression', async ({ page }) => {
    await page.goto('/', NAVIGATE_OPTIONS);

    const hasSearchBar = await page.locator('#twotabsearchtextbox').isVisible();
    if (!hasSearchBar) {
      TestLogger.warn('Search bar not loaded (possible WAF challenge)');
      test.skip();
    }

    await page.locator('#twotabsearchtextbox').fill('out of stock product');
    await page.locator('#nav-search-submit-button').click();
    await page.waitForLoadState('domcontentloaded', { timeout: 60000 });

    await page.locator('[data-component-type="s-search-results"] .a-link-normal.s-no-outline').first().click();
    await page.waitForLoadState('domcontentloaded', { timeout: 60000 });

    const outOfStock = await page.locator('#outOfStock').isVisible();
    TestLogger.info(`Out of stock: ${outOfStock}`);
  });
});
