import { expect, Page } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { CreateAccountPage } from '../pages/CreateAccountPage';
import { Library } from './Library';
import { ProductPage } from '../pages/ProductPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

/**
 * PageManager class to manage page objects and navigation
 */
export class PageManager {
    private page: Page;
    readonly library: Library;

    // Page objects
    private _homePage?: HomePage;
    private _loginPage?: LoginPage;
    private _createAccountPage?: CreateAccountPage;
    private _productPage?: ProductPage;
    private _cartPage?: CartPage;
    private _checkoutPage?: CheckoutPage;

    constructor(page: Page) {
        this.page = page;
        this.library = new Library(this.page);
    }

    // Getters for each page
    get homePage(): HomePage {
        if (!this._homePage) {
            this._homePage = new HomePage(this.page);
        }
        return this._homePage;
    }

    get loginPage(): LoginPage {
        if (!this._loginPage) {
            this._loginPage = new LoginPage(this.page);
        }
        return this._loginPage;
    }

    get createAccountPage(): CreateAccountPage {
        if (!this._createAccountPage) {
            this._createAccountPage = new CreateAccountPage(this.page);
        }
        return this._createAccountPage;
    }

    get productPage(): ProductPage {
        if (!this._productPage) {
            this._productPage = new ProductPage(this.page);
        }
        return this._productPage;
    }

    get cartPage(): CartPage {
        if (!this._cartPage) {
            this._cartPage = new CartPage(this.page);
        }
        return this._cartPage;
    }

    get checkoutPage(): CheckoutPage {
        if (!this._checkoutPage) {
            this._checkoutPage = new CheckoutPage(this.page);
        }
        return this._checkoutPage;
    }

    /**
     * Navigate to the Advantage Online Shopping home page
     */
    async goToAdvantageOnlineShopping(): Promise<void> {
        await this.library.goto('/');
        await this.library.pageWaitForLoadState('networkidle');
        await this.library.pageWaitForLoadState('domcontentloaded');
        
        // Verify the page title to ensure we are on the correct page
        await expect(await this.library.getPageTitle()).toContain("Advantage Shopping")
        await this.homePage.verifyAllLinksAreVisibleInHome();
    }

}