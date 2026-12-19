import { test, expect } from '../../fixtures/baseFixture';
import { searchTerms } from '../../data/test-data.factory';

for (const query of searchTerms) {
  test(`data-driven: search for ${query.term}`, async ({ homePage, page }) => {
    await test.step('Open Amazon home page', async () => {
      await homePage.navigate();
    });

    await test.step(`Search for ${query.term}`, async () => {
      await homePage.searchFor(query.term);
    });

    await test.step('Verify search results page loads', async () => {
      await expect(page).toHaveURL(/s\?/);
    });

    await test.info().attach('search-data', {
      body: JSON.stringify({ term: query.term, expectedInResult: query.expectedInResult }),
      contentType: 'application/json',
    });

    const count = await page.locator('[data-component-type="s-search-result"]')
      .count();
    expect(count).toBeGreaterThan(0);
  });
}
