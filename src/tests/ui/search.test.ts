import { test, expect } from '@playwright/test';
import { TestLogger } from '../../utils/logger';

test.describe('Amazon Search Suite', () => {
  test('should search for a product and verify results @smoke @regression', async ({ page }) => {
    const product = 'iPhone 15';

    await test.step('Navigate to Amazon home page', async () => {
      await page.goto('/');
      await expect(page.locator('#nav-logo')).toBeVisible();
    });

    await test.step(`Search for product: ${product}`, async () => {
      await page.locator('#twotabsearchtextbox').fill('');
      await page.locator('#twotabsearchtextbox').type(product, { delay: 50 });
      await page.locator('#nav-search-submit-button').click();
      await page.waitForLoadState('networkidle');
    });

    await test.step('Verify search results are displayed', async () => {
      await expect(page.locator('[data-component-type="s-search-results"]')).toBeVisible();
      const resultCount = await page.locator('.a-size-medium.a-color-base.a-text-normal').count();
      TestLogger.info(`Search results found: ${resultCount}`);
      expect(resultCount).toBeGreaterThan(0);
    });

    await test.step('Verify first product title contains search term', async () => {
      const firstTitle = await page.locator('.a-size-medium.a-color-base.a-text-normal').first().textContent();
      TestLogger.info(`First product: ${firstTitle}`);
      expect(firstTitle?.toLowerCase()).toContain(product.toLowerCase());
    });
  });

  test('should navigate to next page of search results @regression', async ({ page }) => {
    await page.goto('/');
    await page.locator('#twotabsearchtextbox').fill('laptop');
    await page.locator('#nav-search-submit-button').click();
    await page.waitForLoadState('networkidle');

    await test.step('Click next page', async () => {
      const nextButton = page.locator('.s-pagination-next');
      if (await nextButton.isVisible()) {
        await nextButton.click();
        await page.waitForLoadState('networkidle');
      }
    });
  });
});
