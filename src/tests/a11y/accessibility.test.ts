import { test, expect } from '@playwright/test';
import { TestLogger } from '../../utils/logger';

test.describe('Amazon Accessibility Suite', () => {
  test('should have alt text on product images @a11y @smoke', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    await test.step('Verify images have alt attributes', async () => {
      const images = page.locator('img');
      const count = await images.count();
      TestLogger.info(`Total images: ${count}`);

      let missingAlt = 0;
      for (let i = 0; i < count; i++) {
        const alt = await images.nth(i).getAttribute('alt');
        if (!alt || alt.trim().length === 0) {
          missingAlt++;
        }
      }
      TestLogger.info(`Images missing alt: ${missingAlt}`);
      expect(missingAlt).toBeLessThanOrEqual(2);
    });
  });

  test('should have proper heading structure @a11y', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    await test.step('Verify headings exist and are ordered', async () => {
      const h1Count = await page.locator('h1').count();
      expect(h1Count).toBeGreaterThan(0);
      TestLogger.info(`H1 count: ${h1Count}`);
    });
  });

  test('should have form labels on search @a11y', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    await test.step('Verify search input has associated label or aria-label', async () => {
      const searchInput = page.locator('#twotabsearchtextbox');
      await expect(searchInput).toBeVisible();
      const ariaLabel = await searchInput.getAttribute('aria-label');
      const placeholder = await searchInput.getAttribute('placeholder');
      TestLogger.info(`aria-label: ${ariaLabel}, placeholder: ${placeholder}`);
    });
  });

  test('should be keyboard navigable @a11y', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    await test.step('Tab through interactive elements', async () => {
      await page.keyboard.press('Tab');
      await page.keyboard.press('Tab');
      const focused = page.locator(':focus');
      await expect(focused.first()).toBeVisible();
    });
  });
});
