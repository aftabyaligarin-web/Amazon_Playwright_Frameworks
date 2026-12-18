import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { TestLogger } from '../utils/logger';
import { AMAZON_SELECTORS, AMAZON_URLS } from '../constants';

export class HomePage extends BasePage {
  readonly searchBar: Locator;
  readonly searchButton: Locator;
  readonly cartLink: Locator;
  readonly accountList: Locator;
  readonly ordersLink: Locator;
  readonly signOut: Locator;
  readonly hamburgerMenu: Locator;
  readonly logo: Locator;

  constructor(page: Page) {
    super(page, AMAZON_URLS.home);
    this.searchBar = page.locator(AMAZON_SELECTORS.header.searchBar);
    this.searchButton = page.locator(AMAZON_SELECTORS.header.searchButton);
    this.cartLink = page.locator(AMAZON_SELECTORS.header.cartLink);
    this.accountList = page.locator(AMAZON_SELECTORS.header.accountList);
    this.ordersLink = page.locator(AMAZON_SELECTORS.header.ordersLink);
    this.signOut = page.locator(AMAZON_SELECTORS.header.signOut);
    this.hamburgerMenu = page.locator(AMAZON_SELECTORS.header.hamburgerMenu);
    this.logo = page.locator(AMAZON_SELECTORS.header.logo);
  }

  async searchProduct(productName: string): Promise<void> {
    TestLogger.step(`Search for product: ${productName}`);
    await this.searchBar.waitFor({ state: 'visible' });
    await this.searchBar.fill('');
    await this.searchBar.type(productName, { delay: 50 });
    await this.searchButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async openCart(): Promise<void> {
    TestLogger.step('Open shopping cart');
    await this.cartLink.click();
    await this.page.waitForLoadState('networkidle');
  }

  async openAccount(): Promise<void> {
    TestLogger.step('Open account list');
    await this.accountList.hover();
    await this.page.waitForTimeout(1000);
  }

  async openOrders(): Promise<void> {
    TestLogger.step('Open orders page');
    await this.ordersLink.click();
    await this.page.waitForLoadState('networkidle');
  }

  async signOutUser(): Promise<void> {
    TestLogger.step('Sign out user');
    await this.signOut.click();
    await this.page.waitForLoadState('networkidle');
  }

  async isLoggedIn(): Promise<boolean> {
    return await this.helper.isVisible(this.accountList);
  }

  async verifyHomePageLoaded(): Promise<void> {
    TestLogger.step('Verify Amazon home page loaded');
    await expect(this.logo).toBeVisible();
    await expect(this.searchBar).toBeVisible();
    await expect(this.cartLink).toBeVisible();
  }
}
