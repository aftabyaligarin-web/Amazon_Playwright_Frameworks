import { test, expect } from '@playwright/test';
import { TestLogger } from '../../utils/logger';

test.describe('Amazon Performance Suite', () => {
  test('should measure home page load time @perf @smoke', async ({ page }) => {
    const startTime = Date.now();

    await page.goto('/', { waitUntil: 'networkidle' });

    const loadTime = Date.now() - startTime;
    TestLogger.info(`Home page load time: ${loadTime}ms`);

    expect(loadTime).toBeLessThan(10000);
  });

  test('should measure search response time @perf', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    const startTime = Date.now();
    await page.locator('#twotabsearchtextbox').fill('laptop');
    await page.locator('#nav-search-submit-button').click();
    await page.waitForLoadState('networkidle');

    const searchTime = Date.now() - startTime;
    TestLogger.info(`Search response time: ${searchTime}ms`);

    expect(searchTime).toBeLessThan(15000);
  });

  test('should measure product detail load time @perf', async ({ page }) => {
    await page.goto('/');
    await page.locator('#twotabsearchtextbox').fill('headphones');
    await page.locator('#nav-search-submit-button').click();
    await page.waitForLoadState('networkidle');
    await page.locator('[data-component-type="s-search-results"] .a-link-normal.s-no-outline').first().click();

    const startTime = Date.now();
    await page.waitForLoadState('networkidle');
    const productLoadTime = Date.now() - startTime;

    TestLogger.info(`Product detail load time: ${productLoadTime}ms`);
    expect(productLoadTime).toBeLessThan(10000);
  });

  test('should check page performance metrics @perf', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });

    const metrics = await page.evaluate(() => {
      const navigation = performance.getEntriesByType('navigation')[0] as any;
      return {
        domContentLoaded: navigation ? navigation.domContentLoadedEventEnd - navigation.domContentLoadedEventStart : 0,
        loadComplete: navigation ? navigation.loadEventEnd - navigation.loadEventStart : 0,
        firstPaint: performance.getEntriesByType('paint').find((p: any) => p.name === 'first-paint')?.startTime || 0,
      };
    });

    TestLogger.info(`Performance metrics: ${JSON.stringify(metrics)}`);
    expect(metrics.loadComplete).toBeLessThan(10000);
  });
});
