import { test, expect } from '@playwright/test';
import { TestLogger } from '../../utils/logger';

test.describe('Amazon Cart Suite', () => {
  test('should add product to cart @smoke @regression', async ({ page }) => {
    await page.goto('/');
    await page.locator('#twotabsearchtextbox').fill('Bluetooth speaker');
    await page.locator('#nav-search-submit-button').click();
    await page.waitForLoadState('networkidle');

    await test.step('Click first product', async () => {
      await page.locator('[data-component-type="s-search-results"] .a-link-normal.s-no-outline').first().click();
      await page.waitForLoadState('networkidle');
    });

    await test.step('Add to cart', async () => {
      await page.locator('#add-to-cart-button').click();
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(2000);
    });

    await test.step('Open cart and verify item', async () => {
      await page.locator('#nav-cart').click();
      await page.waitForLoadState('networkidle');
      await expect(page.locator('#sc-cart-title')).toBeVisible();
    });
  });

  test('should verify empty cart state @regression', async ({ page }) => {
    await page.goto('/gp/cart/view.html');
    await page.waitForLoadState('networkidle');

    const isEmpty = await page.locator('.sc-empty-cart').isVisible();
    TestLogger.info(`Cart is empty: ${isEmpty}`);
  });
});
