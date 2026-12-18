import { Page, Locator, expect } from '@playwright/test';

export class ElementHelper {
  constructor(private page: Page) {}

  async click(locator: Locator | string, options?: { timeout?: number }): Promise<void> {
    const el = typeof locator === 'string' ? this.page.locator(locator) : locator;
    await el.waitFor({ state: 'visible', timeout: options?.timeout });
    await el.click(options);
  }

  async type(locator: Locator | string, text: string, options?: { clear?: boolean; timeout?: number }): Promise<void> {
    const el = typeof locator === 'string' ? this.page.locator(locator) : locator;
    await el.waitFor({ state: 'visible', timeout: options?.timeout });
    if (options?.clear) {
      await el.fill('');
    }
    await el.type(text, { delay: 50 });
  }

  async fill(locator: Locator | string, text: string, options?: { timeout?: number }): Promise<void> {
    const el = typeof locator === 'string' ? this.page.locator(locator) : locator;
    await el.waitFor({ state: 'visible', timeout: options?.timeout });
    await el.fill(text);
  }

  async selectOption(locator: Locator | string, value: string, options?: { timeout?: number }): Promise<void> {
    const el = typeof locator === 'string' ? this.page.locator(locator) : locator;
    await el.waitFor({ state: 'visible', timeout: options?.timeout });
    await el.selectOption({ label: value });
  }

  async getText(locator: Locator | string, options?: { timeout?: number }): Promise<string> {
    const el = typeof locator === 'string' ? this.page.locator(locator) : locator;
    await el.waitFor({ state: 'visible', timeout: options?.timeout });
    return (await el.textContent()) ?? '';
  }

  async isVisible(locator: Locator | string, options?: { timeout?: number }): Promise<boolean> {
    const el = typeof locator === 'string' ? this.page.locator(locator) : locator;
    try {
      await el.waitFor({ state: 'visible', timeout: options?.timeout || 5000 });
      return true;
    } catch {
      return false;
    }
  }

  async waitForNavigation(urlPattern: string | RegExp, options?: { timeout?: number }): Promise<void> {
    await this.page.waitForURL(urlPattern, { timeout: options?.timeout });
  }

  async scrollToBottom(): Promise<void> {
    await this.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  }

  async scrollToTop(): Promise<void> {
    await this.page.evaluate(() => window.scrollTo(0, 0));
  }

  async takeScreenshot(name: string): Promise<void> {
    await this.page.screenshot({ path: `reports/screenshots/${name}.png`, fullPage: true });
  }

  async waitForElementHidden(locator: Locator | string, options?: { timeout?: number }): Promise<void> {
    const el = typeof locator === 'string' ? this.page.locator(locator) : locator;
    await el.waitFor({ state: 'hidden', timeout: options?.timeout });
  }

  async assertContains(locator: Locator | string, text: string): Promise<void> {
    const el = typeof locator === 'string' ? this.page.locator(locator) : locator;
    await expect(el).toContainText(text);
  }

  async assertEquals(actual: string, expected: string): Promise<void> {
    expect(actual).toBe(expected);
  }
}
