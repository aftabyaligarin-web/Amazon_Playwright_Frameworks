import { test, expect } from '@playwright/test';
import { TestLogger } from '../../utils/logger';

test.describe('Amazon Product Detail Suite', () => {
  test('should open product detail page and verify price @smoke @regression', async ({ page }) => {
    await page.goto('/');
    await page.locator('#twotabsearchtextbox').fill('Sony headphones');
    await page.locator('#nav-search-submit-button').click();
    await page.waitForLoadState('networkidle');

    await test.step('Click first product', async () => {
      await page.locator('[data-component-type="s-search-results"] .a-link-normal.s-no-outline').first().click();
      await page.waitForLoadState('networkidle');
    });

    await test.step('Verify product page elements', async () => {
      await expect(page.locator('#productTitle')).toBeVisible();
      await expect(page.locator('#corePriceDisplay_desktop_feature_div .a-price-whole')).toBeVisible();
    });

    await test.step('Get product price and title', async () => {
      const title = await page.locator('#productTitle').textContent();
      const price = await page.locator('#corePriceDisplay_desktop_feature_div .a-price-whole').textContent();
      TestLogger.info(`Product: ${title}, Price: ${price}`);
      expect(title?.length).toBeGreaterThan(0);
      expect(price?.length).toBeGreaterThan(0);
    });
  });

  test('should verify out of stock product @regression', async ({ page }) => {
    await page.goto('/');
    await page.locator('#twotabsearchtextbox').fill('out of stock product');
    await page.locator('#nav-search-submit-button').click();
    await page.waitForLoadState('networkidle');

    await page.locator('[data-component-type="s-search-results"] .a-link-normal.s-no-outline').first().click();
    await page.waitForLoadState('networkidle');

    const outOfStock = await page.locator('#outOfStock').isVisible();
    TestLogger.info(`Out of stock: ${outOfStock}`);
  });
});
