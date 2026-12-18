import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { TestLogger } from '../utils/logger';
import { AMAZON_SELECTORS, AMAZON_URLS } from '../constants';
import type { Address } from '../utils/testData';

export class AddressPage extends BasePage {
  readonly fullName: Locator;
  readonly mobileNumber: Locator;
  readonly pincode: Locator;
  readonly houseFlat: Locator;
  readonly street: Locator;
  readonly landmark: Locator;
  readonly townCity: Locator;
  readonly state: Locator;
  readonly addressTypeHome: Locator;
  readonly addressTypeOffice: Locator;
  readonly addAddressButton: Locator;
  readonly addressSaved: Locator;

  constructor(page: Page) {
    super(page, AMAZON_URLS.addressBook);
    this.fullName = page.locator(AMAZON_SELECTORS.address.fullName);
    this.mobileNumber = page.locator(AMAZON_SELECTORS.address.mobileNumber);
    this.pincode = page.locator(AMAZON_SELECTORS.address.pincode);
    this.houseFlat = page.locator(AMAZON_SELECTORS.address.houseFlat);
    this.street = page.locator(AMAZON_SELECTORS.address.street);
    this.landmark = page.locator(AMAZON_SELECTORS.address.landmark);
    this.townCity = page.locator(AMAZON_SELECTORS.address.townCity);
    this.state = page.locator(AMAZON_SELECTORS.address.state);
    this.addressTypeHome = page.locator(AMAZON_SELECTORS.address.addressTypeHome);
    this.addressTypeOffice = page.locator(AMAZON_SELECTORS.address.addressTypeOffice);
    this.addAddressButton = page.locator(AMAZON_SELECTORS.address.addAddressButton);
    this.addressSaved = page.locator(AMAZON_SELECTORS.address.addressSaved);
  }

  async verifyAddressPageLoaded(): Promise<void> {
    TestLogger.step('Verify address page loaded');
    await expect(this.fullName).toBeVisible();
  }

  async fillAddress(address: Address): Promise<void> {
    TestLogger.step('Fill delivery address form');
    await this.fullName.waitFor({ state: 'visible' });
    await this.fullName.fill('');
    await this.fullName.type(address.name, { delay: 50 });

    await this.mobileNumber.fill('');
    await this.mobileNumber.type(address.mobile, { delay: 50 });

    await this.pincode.fill('');
    await this.pincode.type(address.pincode, { delay: 50 });

    await this.houseFlat.fill('');
    await this.houseFlat.type(address.house, { delay: 50 });

    await this.street.fill('');
    await this.street.type(address.street, { delay: 50 });

    await this.landmark.fill('');
    await this.landmark.type(address.landmark, { delay: 50 });

    await this.townCity.fill('');
    await this.townCity.type(address.town, { delay: 50 });

    await this.state.fill('');
    await this.state.type(address.state, { delay: 50 });

    if (address.addressType === 'Home') {
      await this.addressTypeHome.click();
    } else {
      await this.addressTypeOffice.click();
    }

    await this.page.waitForTimeout(1000);
  }

  async submitAddress(): Promise<void> {
    TestLogger.step('Submit address form');
    await this.addAddressButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async addNewAddress(address: Address): Promise<void> {
    await this.fillAddress(address);
    await this.submitAddress();
  }

  async isAddressSaved(): Promise<boolean> {
    return await this.helper.isVisible(this.addressSaved);
  }
}
