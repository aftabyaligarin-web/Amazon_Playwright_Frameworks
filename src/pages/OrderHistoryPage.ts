import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { TestLogger } from '../utils/logger';
import { AMAZON_SELECTORS, AMAZON_URLS } from '../constants';

export class OrderHistoryPage extends BasePage {
  readonly ordersContainer: Locator;
  readonly orderIds: Locator;
  readonly orderDates: Locator;
  readonly orderStatuses: Locator;
  readonly orderTotals: Locator;

  constructor(page: Page) {
    super(page, AMAZON_URLS.orders);
    this.ordersContainer = page.locator(AMAZON_SELECTORS.footer.privacyNotice);
    this.orderIds = page.locator('.a-fixed-left-grid-col.a-col-left .a-link-normal');
    this.orderDates = page.locator('.a-color-secondary.value');
    this.orderStatuses = page.locator('.a-color-success');
    this.orderTotals = page.locator('.a-price-whole');
  }

  async verifyOrdersPageLoaded(): Promise<void> {
    TestLogger.step('Verify orders page loaded');
    await this.page.waitForLoadState('networkidle');
  }

  async getOrderCount(): Promise<number> {
    return await this.orderIds.count();
  }

  async getOrderIdAt(index: number): Promise<string> {
    return (await this.orderIds.nth(index).textContent()) ?? '';
  }

  async getOrderStatusAt(index: number): Promise<string> {
    return (await this.orderStatuses.nth(index).textContent()) ?? '';
  }

  async getOrderTotalAt(index: number): Promise<string> {
    return (await this.orderTotals.nth(index).textContent()) ?? '';
  }

  async verifyOrderExists(orderId: string): Promise<void> {
    TestLogger.step(`Verify order exists: ${orderId}`);
    const count = await this.getOrderCount();
    let found = false;
    for (let i = 0; i < count; i++) {
      const id = await this.getOrderIdAt(i);
      if (id.includes(orderId)) {
        found = true;
        break;
      }
    }
    expect(found).toBe(true);
  }
}
