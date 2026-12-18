import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { TestLogger } from '../utils/logger';
import { AMAZON_SELECTORS, AMAZON_URLS } from '../constants';

export class SignInPage extends BasePage {
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly continueButton: Locator;
  readonly signInButton: Locator;
  readonly errorMessage: Locator;
  readonly createAccount: Locator;
  readonly keepSignedIn: Locator;

  constructor(page: Page) {
    super(page, AMAZON_URLS.signIn);
    this.emailInput = page.locator(AMAZON_SELECTORS.signIn.emailInput);
    this.passwordInput = page.locator(AMAZON_SELECTORS.signIn.passwordInput);
    this.continueButton = page.locator(AMAZON_SELECTORS.signIn.continueButton);
    this.signInButton = page.locator(AMAZON_SELECTORS.signIn.signInButton);
    this.errorMessage = page.locator(AMAZON_SELECTORS.signIn.errorMessage);
    this.createAccount = page.locator(AMAZON_SELECTORS.signIn.createAccount);
    this.keepSignedIn = page.locator(AMAZON_SELECTORS.signIn.keepSignedIn);
  }

  async verifySignInPageLoaded(): Promise<void> {
    TestLogger.step('Verify sign-in page loaded');
    await expect(this.emailInput).toBeVisible();
  }

  async enterEmail(email: string): Promise<void> {
    TestLogger.step('Enter email address');
    await this.emailInput.waitFor({ state: 'visible' });
    await this.emailInput.fill('');
    await this.emailInput.type(email, { delay: 50 });
  }

  async clickContinue(): Promise<void> {
    TestLogger.step('Click continue');
    await this.continueButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async enterPassword(password: string): Promise<void> {
    TestLogger.step('Enter password');
    await this.passwordInput.waitFor({ state: 'visible' });
    await this.passwordInput.fill('');
    await this.passwordInput.type(password, { delay: 50 });
  }

  async clickSignIn(): Promise<void> {
    TestLogger.step('Click sign in');
    await this.signInButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async login(email: string, password: string): Promise<void> {
    TestLogger.step('Perform login');
    await this.enterEmail(email);
    await this.clickContinue();
    await this.enterPassword(password);
    await this.clickSignIn();
  }

  async getErrorMessage(): Promise<string> {
    return (await this.errorMessage.textContent()) ?? '';
  }

  async isErrorVisible(): Promise<boolean> {
    return await this.helper.isVisible(this.errorMessage);
  }

  async clickCreateAccount(): Promise<void> {
    TestLogger.step('Click create account');
    await this.createAccount.click();
    await this.page.waitForLoadState('networkidle');
  }
}
