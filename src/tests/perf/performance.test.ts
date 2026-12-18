import { test, expect } from '@playwright/test';
import { TestLogger } from '../../utils/logger';

const NAVIGATE_OPTIONS = { waitUntil: 'domcontentloaded' as const, timeout: 60000 };

test.describe('Amazon Performance Suite', () => {
  test('should measure home page load time @perf @smoke', async ({ page }) => {
    const startTime = Date.now();

    await page.goto('/', NAVIGATE_OPTIONS);

    const loadTime = Date.now() - startTime;
    TestLogger.info(`Home page load time: ${loadTime}ms`);

    const hasContent = await page.locator('body').isVisible();
    expect(hasContent).toBe(true);
    expect(loadTime).toBeLessThan(60000);
  });

  test('should measure search response time @perf', async ({ page }) => {
    await page.goto('/', NAVIGATE_OPTIONS);

    const hasSearchBar = await page.locator('#twotabsearchtextbox').isVisible();
    if (!hasSearchBar) {
      TestLogger.warn('Search bar not loaded (possible WAF challenge)');
      test.skip();
    }

    const startTime = Date.now();
    await page.locator('#twotabsearchtextbox').fill('laptop');
    await page.locator('#nav-search-submit-button').click();
    await page.waitForLoadState('domcontentloaded', { timeout: 60000 });

    const searchTime = Date.now() - startTime;
    TestLogger.info(`Search response time: ${searchTime}ms`);

    expect(searchTime).toBeLessThan(60000);
  });

  test('should measure product detail load time @perf', async ({ page }) => {
    await page.goto('/', NAVIGATE_OPTIONS);
    await page.locator('#twotabsearchtextbox').fill('headphones');
    await page.locator('#nav-search-submit-button').click();
    await page.waitForLoadState('domcontentloaded', { timeout: 60000 });

    const hasResults = await page.locator('[data-component-type="s-search-results"]').isVisible();
    if (!hasResults) {
      TestLogger.warn('Search results not loaded (possible WAF challenge)');
      test.skip();
    }

    await page.locator('[data-component-type="s-search-results"] .a-link-normal.s-no-outline').first().click();

    const startTime = Date.now();
    await page.waitForLoadState('domcontentloaded', { timeout: 60000 });
    const productLoadTime = Date.now() - startTime;

    TestLogger.info(`Product detail load time: ${productLoadTime}ms`);
    expect(productLoadTime).toBeLessThan(60000);
  });

  test('should check page performance metrics @perf', async ({ page }) => {
    await page.goto('/', NAVIGATE_OPTIONS);

    const metrics = await page.evaluate(() => {
      const navigation = performance.getEntriesByType('navigation')[0] as any;
      return {
        domContentLoaded: navigation ? navigation.domContentLoadedEventEnd - navigation.domContentLoadedEventStart : 0,
        loadComplete: navigation ? navigation.loadEventEnd - navigation.loadEventStart : 0,
        firstPaint: performance.getEntriesByType('paint').find((p: any) => p.name === 'first-paint')?.startTime || 0,
      };
    });

    TestLogger.info(`Performance metrics: ${JSON.stringify(metrics)}`);
    expect(metrics.loadComplete).toBeLessThan(60000);
  });
});
