import { Page, Locator, expect } from '@playwright/test';
import { Header } from '../components/Header';

export class HomePage {
  readonly header: Header;
  readonly ourProductsLink: Locator;
  readonly specialOfferLink: Locator;
  readonly popularItemsLink: Locator;
  readonly contactUsLink: Locator;

  constructor(page: Page) {
    this.header = new Header(page);
    this.ourProductsLink = page.getByRole('link', { name: 'OUR PRODUCTS' });
    this.specialOfferLink = page.getByRole('link', { name: 'SPECIAL OFFER' });
    this.popularItemsLink = page.getByRole('link', { name: 'POPULAR ITEMS' });
    this.contactUsLink = page.getByRole('link', { name: 'CONTACT US' });
  }

  // Method to verify the presence of all links on the home page
  async verifyAllLinksAreVisibleInHome() {
    this.header.waitForLoaderToDissapear();
    await expect(this.ourProductsLink).toBeVisible();
    await expect(this.specialOfferLink).toBeVisible();
    await expect(this.popularItemsLink).toBeVisible();
    await expect(this.contactUsLink).toBeVisible();
    await expect(this.header.searchIcon).toBeVisible();
    await expect(this.header.userMenu).toBeVisible();
    await expect(this.header.helpLink).toBeVisible();
    await expect(this.header.advantageDemoLogo).toBeVisible();
  }



}
