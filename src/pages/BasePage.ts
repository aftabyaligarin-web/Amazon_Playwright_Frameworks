import { Page, Locator } from '@playwright/test';
import { TestLogger } from '../utils/logger';
import { ElementHelper } from '../utils/helpers';

export abstract class BasePage {
  protected readonly page: Page;
  protected readonly helper: ElementHelper;
  protected readonly url: string;

  constructor(page: Page, url: string = '') {
    this.page = page;
    this.helper = new ElementHelper(page);
    this.url = url;
  }

  async goto(): Promise<void> {
    TestLogger.step(`Navigate to: ${this.url}`);
    await this.page.goto(this.url, { waitUntil: 'domcontentloaded' });
    await this.page.waitForLoadState('networkidle');
  }

  async waitForPageLoad(): Promise<void> {
    await this.page.waitForLoadState('networkidle');
  }

  getPageTitle(): Promise<string> {
    return this.page.title();
  }

  getCurrentUrl(): string {
    return this.page.url();
  }

  async takeScreenshot(name: string): Promise<void> {
    await this.helper.takeScreenshot(name);
  }

  protected locator(selector: string): Locator {
    return this.page.locator(selector);
  }

  protected async click(selector: string): Promise<void> {
    TestLogger.step(`Click: ${selector}`);
    await this.helper.click(this.locator(selector));
  }

  protected async fill(selector: string, value: string): Promise<void> {
    TestLogger.step(`Fill: ${selector} with [REDACTED]`);
    await this.helper.fill(this.locator(selector), value);
  }

  protected async type(selector: string, value: string): Promise<void> {
    TestLogger.step(`Type: ${selector}`);
    await this.helper.type(this.locator(selector), value);
  }

  protected async getText(selector: string): Promise<string> {
    return this.helper.getText(this.locator(selector));
  }

  protected async isVisible(selector: string): Promise<boolean> {
    return this.helper.isVisible(this.locator(selector));
  }
}
