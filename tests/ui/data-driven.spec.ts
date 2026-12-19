import { test, expect } from '@playwright/test';
import { searchTerms } from '../../data/test-data.factory';

for (const query of searchTerms) {
  test(`data-driven: search for ${query.term}`, async ({ page }) => {
    await test.step('Render a mock search page', async () => {
      await page.setContent(
        `<input id="search" placeholder="Search"><div id="results">${[...Array(5)].map((_, i) => `<div class="result">${query.term} result ${i + 1}</div>`).join('')}</div>`
      );
    });

    await test.step(`Enter ${query.term}`, async () => {
      await page.getByPlaceholder('Search').fill(query.term);
    });

    await test.step('Verify results render for the searched term', async () => {
      await test.info().attach('search-data', {
        body: JSON.stringify({ term: query.term, expectedInResult: query.expectedInResult }),
        contentType: 'application/json',
      });

      const results = page.locator('.result');
      await expect(results.first()).toContainText(query.term);
      expect(await results.count()).toBeGreaterThan(0);
    });
  });
}
