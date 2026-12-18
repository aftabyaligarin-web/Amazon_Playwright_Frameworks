import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { TestLogger } from '../utils/logger';
import { AMAZON_SELECTORS } from '../constants';

export class ProductDetailPage extends BasePage {
  readonly productTitle: Locator;
  readonly productPrice: Locator;
  readonly productMRP: Locator;
  readonly productRating: Locator;
  readonly reviewsCount: Locator;
  readonly addToCartButton: Locator;
  readonly buyNowButton: Locator;
  readonly quantityDropdown: Locator;
  readonly inStockIndicator: Locator;
  readonly outOfStockIndicator: Locator;
  readonly dealBadge: Locator;
  readonly couponText: Locator;
  readonly productImage: Locator;
  readonly featureBullets: Locator;

  constructor(page: Page) {
    super(page);
    this.productTitle = page.locator(AMAZON_SELECTORS.product.title);
    this.productPrice = page.locator(AMAZON_SELECTORS.product.price);
    this.productMRP = page.locator(AMAZON_SELECTORS.product.mrp);
    this.productRating = page.locator(AMAZON_SELECTORS.product.rating);
    this.reviewsCount = page.locator(AMAZON_SELECTORS.product.reviewsCount);
    this.addToCartButton = page.locator(AMAZON_SELECTORS.product.addToCart);
    this.buyNowButton = page.locator(AMAZON_SELECTORS.product.buyNow);
    this.quantityDropdown = page.locator(AMAZON_SELECTORS.product.quantityDropdown);
    this.inStockIndicator = page.locator(AMAZON_SELECTORS.product.inStock);
    this.outOfStockIndicator = page.locator(AMAZON_SELECTORS.product.outOfStock);
    this.dealBadge = page.locator(AMAZON_SELECTORS.product.dealBadge);
    this.couponText = page.locator(AMAZON_SELECTORS.product.couponText);
    this.productImage = page.locator(AMAZON_SELECTORS.product.productImage);
    this.featureBullets = page.locator(AMAZON_SELECTORS.product.featureBullets);
  }

  async verifyProductPageLoaded(): Promise<void> {
    TestLogger.step('Verify product detail page loaded');
    await expect(this.productTitle).toBeVisible();
    await expect(this.productPrice).toBeVisible();
  }

  async getProductTitle(): Promise<string> {
    return (await this.productTitle.textContent()) ?? '';
  }

  async getProductPrice(): Promise<string> {
    return (await this.productPrice.textContent()) ?? '';
  }

  async getProductRating(): Promise<string> {
    return (await this.productRating.textContent()) ?? '';
  }

  async isInStock(): Promise<boolean> {
    return await this.helper.isVisible(this.inStockIndicator);
  }

  async isOutOfStock(): Promise<boolean> {
    return await this.helper.isVisible(this.outOfStockIndicator);
  }

  async selectQuantity(quantity: string): Promise<void> {
    TestLogger.step(`Select quantity: ${quantity}`);
    await this.quantityDropdown.waitFor({ state: 'visible' });
    await this.quantityDropdown.selectOption({ label: quantity });
  }

  async addToCart(): Promise<void> {
    TestLogger.step('Add product to cart');
    await this.addToCartButton.waitFor({ state: 'visible' });
    await this.addToCartButton.click();
    await this.page.waitForLoadState('networkidle');
    await this.page.waitForTimeout(2000);
  }

  async buyNow(): Promise<void> {
    TestLogger.step('Buy product now');
    await this.buyNowButton.waitFor({ state: 'visible' });
    await this.buyNowButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async getFeatureBullets(): Promise<string[]> {
    const count = await this.featureBullets.count();
    const bullets: string[] = [];
    for (let i = 0; i < count; i++) {
      bullets.push((await this.featureBullets.nth(i).textContent()) ?? '');
    }
    return bullets;
  }

  async verifyPriceDisplayed(): Promise<void> {
    TestLogger.step('Verify product price is displayed');
    const price = await this.getProductPrice();
    expect(price.length).toBeGreaterThan(0);
  }
}
