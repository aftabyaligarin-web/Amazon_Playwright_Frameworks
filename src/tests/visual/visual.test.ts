import { test, expect } from '@playwright/test';

test.describe('Amazon Visual Regression Suite', () => {
  test('should match home page snapshot @visual', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    await test.step('Take homepage screenshot and compare', async () => {
      await expect(page).toHaveScreenshot('amazon-homepage.png', {
        maxDiffPixelRatio: 0.1,
        threshold: 0.2,
      });
    });
  });

  test('should match search results snapshot @visual', async ({ page }) => {
    await page.goto('/');
    await page.locator('#twotabsearchtextbox').fill('headphones');
    await page.locator('#nav-search-submit-button').click();
    await page.waitForLoadState('networkidle');

    await test.step('Take search results screenshot', async () => {
      await expect(page).toHaveScreenshot('amazon-search-results.png', {
        maxDiffPixelRatio: 0.1,
        fullPage: true,
      });
    });
  });

  test('should match product detail snapshot @visual', async ({ page }) => {
    await page.goto('/');
    await page.locator('#twotabsearchtextbox').fill('laptop');
    await page.locator('#nav-search-submit-button').click();
    await page.waitForLoadState('networkidle');
    await page.locator('[data-component-type="s-search-results"] .a-link-normal.s-no-outline').first().click();
    await page.waitForLoadState('networkidle');

    await test.step('Take product detail screenshot', async () => {
      await expect(page).toHaveScreenshot('amazon-product-detail.png', {
        maxDiffPixelRatio: 0.1,
        fullPage: true,
      });
    });
  });
});
