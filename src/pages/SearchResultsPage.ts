import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { TestLogger } from '../utils/logger';
import { AMAZON_SELECTORS } from '../constants';

export class SearchResultsPage extends BasePage {
  readonly resultsContainer: Locator;
  readonly productTitles: Locator;
  readonly productPrices: Locator;
  readonly productRatings: Locator;
  readonly productImages: Locator;
  readonly firstProduct: Locator;
  readonly nextButton: Locator;

  constructor(page: Page) {
    super(page);
    this.resultsContainer = page.locator(AMAZON_SELECTORS.search.results);
    this.productTitles = page.locator(AMAZON_SELECTORS.search.productTitle);
    this.productPrices = page.locator(AMAZON_SELECTORS.search.productPrice);
    this.productRatings = page.locator(AMAZON_SELECTORS.search.productRating);
    this.productImages = page.locator(AMAZON_SELECTORS.search.productImage);
    this.firstProduct = page.locator(AMAZON_SELECTORS.search.firstProduct);
    this.nextButton = page.locator(AMAZON_SELECTORS.search.nextButton);
  }

  async verifyResultsLoaded(): Promise<void> {
    TestLogger.step('Verify search results loaded');
    await expect(this.resultsContainer).toBeVisible();
    await expect(this.productTitles.first()).toBeVisible();
  }

  async getResultCount(): Promise<number> {
    return await this.productTitles.count();
  }

  async getProductTitleAt(index: number): Promise<string> {
    return (await this.productTitles.nth(index).textContent()) ?? '';
  }

  async getProductPriceAt(index: number): Promise<string> {
    return (await this.productPrices.nth(index).textContent()) ?? '';
  }

  async clickFirstProduct(): Promise<void> {
    TestLogger.step('Click first product in results');
    await this.firstProduct.first().click();
    await this.page.waitForLoadState('networkidle');
  }

  async clickProductAt(index: number): Promise<void> {
    TestLogger.step(`Click product at index: ${index}`);
    await this.productTitles.nth(index).click();
    await this.page.waitForLoadState('networkidle');
  }

  async filterByPrice(min: number, max: number): Promise<void> {
    TestLogger.step(`Filter by price range: ₹${min} - ₹${max}`);
    await this.page.locator(AMAZON_SELECTORS.search.priceFilter).first().click();
    await this.page.waitForTimeout(1000);
  }

  async goToNextPage(): Promise<void> {
    TestLogger.step('Go to next page of results');
    await this.nextButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async hasNextPage(): Promise<boolean> {
    return await this.helper.isVisible(this.nextButton);
  }
}
