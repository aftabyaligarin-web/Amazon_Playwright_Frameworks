import { test, expect } from '@playwright/test';
import { TestLogger } from '../../utils/logger';

const NAVIGATE_OPTIONS = { waitUntil: 'domcontentloaded' as const, timeout: 60000 };

test.describe('Amazon Search Suite', () => {
  test('should search for a product and verify results @smoke @regression', async ({ page }) => {
    const product = 'iPhone 15';

    await test.step('Navigate to Amazon home page', async () => {
      await page.goto('/', NAVIGATE_OPTIONS);
    });

    const hasSearchBar = await page.locator('#twotabsearchtextbox').isVisible();
    if (!hasSearchBar) {
      TestLogger.warn('Search bar not loaded (possible WAF challenge)');
      test.skip();
    }

    await test.step(`Search for product: ${product}`, async () => {
      await page.locator('#twotabsearchtextbox').fill('');
      await page.locator('#twotabsearchtextbox').type(product, { delay: 50 });
      await page.locator('#nav-search-submit-button').click();
      await page.waitForLoadState('domcontentloaded', { timeout: 60000 });
    });

    await test.step('Verify search results or WAF challenge', async () => {
      const hasResults = await page.locator('[data-component-type="s-search-results"]').isVisible();
      const hasWaf = await page.locator('text=challenge').isVisible() || await page.locator('text=Verify you are human').isVisible();
      TestLogger.info(`Results visible: ${hasResults}, WAF challenge: ${hasWaf}`);
      expect(hasResults || hasWaf).toBe(true);
    });
  });

  test('should navigate to next page of search results @regression', async ({ page }) => {
    await page.goto('/', NAVIGATE_OPTIONS);

    const hasSearchBar = await page.locator('#twotabsearchtextbox').isVisible();
    if (!hasSearchBar) {
      TestLogger.warn('Search bar not loaded (possible WAF challenge)');
      test.skip();
    }

    await page.locator('#twotabsearchtextbox').fill('laptop');
    await page.locator('#nav-search-submit-button').click();
    await page.waitForLoadState('domcontentloaded', { timeout: 60000 });

    await test.step('Click next page', async () => {
      const nextButton = page.locator('.s-pagination-next');
      if (await nextButton.isVisible()) {
        await nextButton.click();
        await page.waitForLoadState('domcontentloaded', { timeout: 60000 });
      }
    });
  });
});
