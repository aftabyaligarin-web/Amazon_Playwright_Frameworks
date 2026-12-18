import { test as base, BrowserContext, Page } from '@playwright/test';
import { PageFactory } from '../factories/PageFactory';
import { TestLogger } from '../utils/logger';

type FixtureOptions = {
  pageFactory: PageFactory;
};

export const test = base.extend<FixtureOptions>({
  pageFactory: async ({ page }, use) => {
    const factory = new PageFactory(page);
    await use(factory);
  },
});

export { expect } from '@playwright/test';

export interface AmazonTestFixtures {
  pageFactory: PageFactory;
  context: BrowserContext;
  page: Page;
}

export async function loginViaUI(page: Page, email: string, password: string): Promise<void> {
  const factory = new PageFactory(page);
  await factory.home.goto();
  await factory.home.accountList.click();
  await factory.signIn.login(email, password);
  TestLogger.info('Login via UI completed');
}

export async function loginViaStorageState(page: Page, storageStatePath: string): Promise<void> {
  await page.context().storageState({ path: storageStatePath });
  TestLogger.info('Storage state saved');
}
