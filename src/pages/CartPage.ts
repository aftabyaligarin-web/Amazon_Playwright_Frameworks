import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { TestLogger } from '../utils/logger';
import { AMAZON_SELECTORS, AMAZON_URLS } from '../constants';

export class CartPage extends BasePage {
  readonly cartTitle: Locator;
  readonly cartItems: Locator;
  readonly cartItemTitles: Locator;
  readonly cartItemPrices: Locator;
  readonly cartItemQuantities: Locator;
  readonly cartItemDelete: Locator;
  readonly cartItemSaveForLater: Locator;
  readonly subtotal: Locator;
  readonly proceedToCheckout: Locator;
  readonly emptyCart: Locator;

  constructor(page: Page) {
    super(page, AMAZON_URLS.cart);
    this.cartTitle = page.locator(AMAZON_SELECTORS.cart.cartTitle);
    this.cartItems = page.locator(AMAZON_SELECTORS.cart.cartItems);
    this.cartItemTitles = page.locator(AMAZON_SELECTORS.cart.cartItemTitle);
    this.cartItemPrices = page.locator(AMAZON_SELECTORS.cart.cartItemPrice);
    this.cartItemQuantities = page.locator(AMAZON_SELECTORS.cart.cartItemQuantity);
    this.cartItemDelete = page.locator(AMAZON_SELECTORS.cart.cartItemDelete);
    this.cartItemSaveForLater = page.locator(AMAZON_SELECTORS.cart.cartItemSaveForLater);
    this.subtotal = page.locator(AMAZON_SELECTORS.cart.subtotal);
    this.proceedToCheckout = page.locator(AMAZON_SELECTORS.cart.proceedToCheckout);
    this.emptyCart = page.locator(AMAZON_SELECTORS.cart.emptyCart);
  }

  async verifyCartPageLoaded(): Promise<void> {
    TestLogger.step('Verify cart page loaded');
    await expect(this.cartTitle).toBeVisible();
  }

  async isEmpty(): Promise<boolean> {
    return await this.helper.isVisible(this.emptyCart);
  }

  async getItemCount(): Promise<number> {
    return await this.cartItemTitles.count();
  }

  async getItemTitleAt(index: number): Promise<string> {
    return (await this.cartItemTitles.nth(index).textContent()) ?? '';
  }

  async getItemPriceAt(index: number): Promise<string> {
    return (await this.cartItemPrices.nth(index).textContent()) ?? '';
  }

  async deleteItemAt(index: number): Promise<void> {
    TestLogger.step(`Delete cart item at index: ${index}`);
    await this.cartItemDelete.nth(index).click();
    await this.page.waitForLoadState('networkidle');
  }

  async saveForLaterAt(index: number): Promise<void> {
    TestLogger.step(`Save item for later at index: ${index}`);
    await this.cartItemSaveForLater.nth(index).click();
    await this.page.waitForTimeout(1000);
  }

  async getSubtotal(): Promise<string> {
    return (await this.subtotal.textContent()) ?? '';
  }

  async proceedToCheckoutPage(): Promise<void> {
    TestLogger.step('Proceed to checkout');
    await this.proceedToCheckout.waitFor({ state: 'visible' });
    await this.proceedToCheckout.click();
    await this.page.waitForLoadState('networkidle');
  }

  async verifyItemInCart(productName: string): Promise<void> {
    TestLogger.step(`Verify item in cart: ${productName}`);
    const count = await this.getItemCount();
    let found = false;
    for (let i = 0; i < count; i++) {
      const title = await this.getItemTitleAt(i);
      if (title.includes(productName)) {
        found = true;
        break;
      }
    }
    expect(found).toBe(true);
  }
}
