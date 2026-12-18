import { test, expect } from '@playwright/test';

const NAVIGATE_OPTIONS = { waitUntil: 'domcontentloaded' as const, timeout: 60000 };

test.describe('Amazon Visual Regression Suite', () => {
  test('should match home page snapshot @visual', async ({ page }) => {
    await page.goto('/', NAVIGATE_OPTIONS);
    await page.waitForLoadState('domcontentloaded', { timeout: 60000 });

    const hasContent = await page.locator('body').isVisible();
    expect(hasContent).toBe(true);

    await test.step('Take homepage screenshot', async () => {
      await expect(page).toHaveScreenshot('amazon-homepage.png', {
        maxDiffPixelRatio: 0.1,
        threshold: 0.2,
        fullPage: true,
      });
    });
  });

  test('should match search results snapshot @visual', async ({ page }) => {
    await page.goto('/', NAVIGATE_OPTIONS);

    const hasSearchBar = await page.locator('#twotabsearchtextbox').isVisible();
    if (!hasSearchBar) {
      test.skip();
    }

    await page.locator('#twotabsearchtextbox').fill('headphones');
    await page.locator('#nav-search-submit-button').click();
    await page.waitForLoadState('domcontentloaded', { timeout: 60000 });

    await test.step('Take search results screenshot', async () => {
      await expect(page).toHaveScreenshot('amazon-search-results.png', {
        maxDiffPixelRatio: 0.1,
        fullPage: true,
      });
    });
  });

  test('should match product detail snapshot @visual', async ({ page }) => {
    await page.goto('/', NAVIGATE_OPTIONS);
    await page.locator('#twotabsearchtextbox').fill('laptop');
    await page.locator('#nav-search-submit-button').click();
    await page.waitForLoadState('domcontentloaded', { timeout: 60000 });

    const hasResults = await page.locator('[data-component-type="s-search-results"]').isVisible();
    if (!hasResults) {
      test.skip();
    }

    await page.locator('[data-component-type="s-search-results"] .a-link-normal.s-no-outline').first().click();
    await page.waitForLoadState('domcontentloaded', { timeout: 60000 });

    await test.step('Take product detail screenshot', async () => {
      await expect(page).toHaveScreenshot('amazon-product-detail.png', {
        maxDiffPixelRatio: 0.1,
        fullPage: true,
      });
    });
  });
});
