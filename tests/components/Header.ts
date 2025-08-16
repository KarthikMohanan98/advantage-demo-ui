import { Page, Locator, expect } from '@playwright/test';

export class Header {
  readonly searchIcon: Locator;
  readonly userMenu: Locator;
  readonly cartIcon: Locator;
  readonly helpLink: Locator;
  readonly advantageDemoLogo: Locator;
  readonly searchBox: Locator;
  readonly loader: Locator;
  readonly myAccount: Locator;
  readonly myOrders: Locator;
  readonly signout: Locator;
  readonly userMenuLabel: Locator;
  readonly checkOutCart: Locator;
  readonly emptyCart: Locator;
  readonly clearCart: Locator;

  constructor(page: Page) {
    this.searchIcon = page.getByTitle('SEARCH');
    this.userMenuLabel = page.locator('[id="menuUserLink"] span');
    this.userMenu = page.getByLabel('UserMenu').getByTitle('USER');
    this.helpLink = page.locator('#helpLink');
    this.advantageDemoLogo = page.getByRole('link', { name: 'dvantage DEMO' });
    this.searchBox = page.getByRole('textbox', { name: 'Search' });
    this.cartIcon = page.getByRole('link', { name: 'ShoppingCart' });
    this.loader = page.locator('svg').nth(0);
    this.myAccount = page.getByRole('link', { name: 'My account' });
    this.myOrders = page.getByRole('link', { name: 'My orders' })
    this.signout = page.getByRole('link', { name: 'Sign out' });
    this.checkOutCart = page.getByRole('button', { name: 'CHECKOUT' });
    this.emptyCart = page.getByRole('banner').getByText('Your shopping cart is empty')
    this.clearCart = page.locator(".closeDiv");
  }

  async clickSearch() {
    await this.searchIcon.click();
  }

  async waitForLoaderToDissapear() {
    await this.loader.waitFor({ state: 'hidden', timeout: 15000 });
  }

  async clickUserMenu() {
    await this.userMenu.first().click();
  }

  async clickCart() {
    await this.cartIcon.click();
  }

  async hoverOverCart() {
    await this.cartIcon.hover();
    await expect(this.checkOutCart).toBeVisible();
  }

  async clickHelp() {
    await this.helpLink.click();
  }

  async removeItemFromCart() {
    await this.cartIcon.hover();
    if (await this.clearCart.isVisible()) {
      await this.clearCart.click();

    }
    await expect(this.emptyCart).toBeVisible();
  }

  async searchForProduct(productName: string) {
    await this.searchIcon.click();
    await expect(this.searchBox).toBeVisible();
    await this.searchBox.fill(productName);
    await this.searchIcon.click();
  }

  async verifyUserIsLoggedIn() {
    await this.waitForLoaderToDissapear();
    await this.clickUserMenu();
    await expect(this.myAccount).toBeVisible();
    await expect(this.myOrders).toBeVisible();
    await expect(this.signout).toBeVisible();
  }

  async userSignOut() {
    if (await this.signout.isVisible()) {
      await this.signout.click();
    } else {
      this.clickUserMenu();
      await this.signout.click();
    }
  }
}