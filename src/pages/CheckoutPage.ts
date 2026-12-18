import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { TestLogger } from '../utils/logger';
import { AMAZON_SELECTORS, AMAZON_URLS } from '../constants';

export class CheckoutPage extends BasePage {
  readonly signInHeader: Locator;
  readonly deliveryAddress: Locator;
  readonly addAddress: Locator;
  readonly paymentMethod: Locator;
  readonly placeOrderButton: Locator;
  readonly orderSummary: Locator;
  readonly codOption: Locator;
  readonly cardOption: Locator;
  readonly upiOption: Locator;
  readonly netBanking: Locator;
  readonly emiOption: Locator;
  readonly confirmPlaceOrder: Locator;
  readonly thankYouPage: Locator;
  readonly orderId: Locator;

  constructor(page: Page) {
    super(page, AMAZON_URLS.checkout);
    this.signInHeader = page.locator(AMAZON_SELECTORS.checkout.signInHeader);
    this.deliveryAddress = page.locator(AMAZON_SELECTORS.checkout.deliveryAddress);
    this.addAddress = page.locator(AMAZON_SELECTORS.checkout.addAddress);
    this.paymentMethod = page.locator(AMAZON_SELECTORS.checkout.paymentMethod);
    this.placeOrderButton = page.locator(AMAZON_SELECTORS.checkout.placeOrder);
    this.orderSummary = page.locator(AMAZON_SELECTORS.checkout.orderSummary);
    this.codOption = page.locator(AMAZON_SELECTORS.checkout.codOption);
    this.cardOption = page.locator(AMAZON_SELECTORS.checkout.cardOption);
    this.upiOption = page.locator(AMAZON_SELECTORS.checkout.upiOption);
    this.netBanking = page.locator(AMAZON_SELECTORS.checkout.netBanking);
    this.emiOption = page.locator(AMAZON_SELECTORS.checkout.emiOption);
    this.confirmPlaceOrder = page.locator(AMAZON_SELECTORS.checkout.confirmPlaceOrder);
    this.thankYouPage = page.locator(AMAZON_SELECTORS.checkout.thankYouPage);
    this.orderId = page.locator(AMAZON_SELECTORS.checkout.orderId);
  }

  async verifyCheckoutPageLoaded(): Promise<void> {
    TestLogger.step('Verify checkout page loaded');
    await expect(this.orderSummary).toBeVisible();
  }

  async selectPaymentMethod(method: 'COD' | 'Card' | 'UPI' | 'NetBanking' | 'EMI'): Promise<void> {
    TestLogger.step(`Select payment method: ${method}`);
    const selectorMap: Record<string, Locator> = {
      COD: this.codOption,
      Card: this.cardOption,
      UPI: this.upiOption,
      NetBanking: this.netBanking,
      EMI: this.emiOption,
    };
    const paymentSelector = selectorMap[method];
    if (!paymentSelector) {
      throw new Error(`Unknown payment method: ${method}`);
    }
    await paymentSelector.waitFor({ state: 'visible' });
    await paymentSelector.click();
    await this.page.waitForTimeout(1000);
  }

  async placeOrder(): Promise<void> {
    TestLogger.step('Place order');
    await this.placeOrderButton.waitFor({ state: 'visible' });
    await this.placeOrderButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async verifyOrderPlaced(): Promise<void> {
    TestLogger.step('Verify order placed successfully');
    await expect(this.thankYouPage).toBeVisible();
  }

  async getOrderId(): Promise<string> {
    return (await this.orderId.textContent()) ?? '';
  }

  async addNewAddress(): Promise<void> {
    TestLogger.step('Add new delivery address');
    await this.addAddress.click();
    await this.page.waitForLoadState('networkidle');
  }

  async getOrderSummaryText(): Promise<string> {
    return (await this.orderSummary.textContent()) ?? '';
  }
}
