import { Page, Locator, expect } from '@playwright/test';
import { Header } from '../components/Header';
import { Library } from '../utils/Library';
import { parse } from 'path';

export class CartPage {
    readonly page: Page;
    readonly header: Header;
    readonly library: Library;

    readonly productNameHeader: Locator;
    readonly colorHeader: Locator;
    readonly quantityHeader: Locator;
    readonly priceHeader: Locator;
    readonly productNameCell: Locator;
    readonly productColorCell: Locator;
    readonly productQuantityCell: Locator;
    readonly productPriceCell: Locator;
    readonly paymentOptionsCell: Locator;
    readonly totalCell: Locator;
    readonly checkoutButton: Locator;
    readonly editButton: Locator;
    readonly removeButton: Locator;
    readonly shoppingCartHeading: Locator;


    constructor(page: Page) {
        this.page = page;
        this.header = new Header(page);
        this.library = new Library(page);

        this.productNameHeader = page.getByRole('cell', { name: 'PRODUCT NAME' });
        this.colorHeader = page.getByRole('cell', { name: 'COLOR', exact: true }).first();
        this.quantityHeader = page.getByRole('cell', { name: 'QUANTITY' });
        this.priceHeader = page.getByRole('cell', { name: 'PRICE' });
        this.productNameCell = page.getByRole('cell', { name: 'HP PAVILION 15Z LAPTOP' });
        this.productColorCell = page.getByRole('cell').filter({ has: page.locator('.productColor') });
        this.productQuantityCell = page.locator('td[class="smollCell quantityMobile"] label+label');
        this.productPriceCell = page.locator('td.smollCell > p');
        this.paymentOptionsCell = page.getByRole('cell', { name: 'PAYMENT OPTIONS:' });
        this.totalCell = page.getByRole('cell', { name: 'TOTAL:' });
        this.checkoutButton = page.locator('button#checkOutButton');
        this.editButton = page.getByRole('link', { name: 'EDIT' });
        this.removeButton = page.getByText('REMOVE');
        this.shoppingCartHeading = page.getByRole('heading', { name: /SHOPPING CART/ });
    }

    async verifyCartPageIsLoaded() {
        await expect(this.shoppingCartHeading).toBeVisible();
        await expect(this.productNameHeader).toBeVisible();
        await expect(this.colorHeader).toBeVisible();
        await expect(this.priceHeader).toBeVisible();
        await expect(this.quantityHeader).toBeVisible();
        await expect(this.paymentOptionsCell).toBeVisible();
        await expect(this.checkoutButton).toBeVisible();
        await expect(this.removeButton).toBeVisible();
        await expect(this.editButton).toBeVisible();
    }

    async proceedToCheckout() {
        await this.checkoutButton.click();
    }

    async editProduct() {
        await this.editButton.click();
    }


    async removeProduct() {
        await this.removeButton.click();
    }

    async verifyProductInCart(productName: string) {
        const productCell = await this.page.getByRole('cell', { name: productName });
        await expect(productCell).toBeVisible();
    }

    async verifyProductColor(color: string) {
        this.library.waitForLocatorToBeVisible(this.productColorCell);
        const colorcell = await this.productColorCell.getAttribute('title');
        await expect(colorcell).toBe(color);
    }

    async getCartItemCount(): Promise<number> {
        const quantity = await this.productQuantityCell.textContent();

        return parseInt(quantity?.trim() || '0', 10);
    }

    async getTotalPrice(): Promise<number> {
        const totalText = await this.totalCell.textContent();
        // Match price pattern dollar sign, digits with commas, decimal point
        const match = totalText?.match(/\$([0-9,]+\.\d{2})/);

        if (match && match[1]) {
            const priceWithoutCommas = match[1].replace(/,/g, '');
            return parseFloat(priceWithoutCommas);
        }

        return 0;
    }



}