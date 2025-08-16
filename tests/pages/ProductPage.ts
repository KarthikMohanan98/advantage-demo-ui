import { Page, Locator, expect } from '@playwright/test';
import { Header } from '../components/Header';
import { Library } from '../utils/Library';
import { th } from '@faker-js/faker';

export class ProductPage {
  readonly header: Header;
  readonly library: Library;
  readonly page: Page;

  // Product details elements
  readonly productNameHeading: Locator;
  readonly colorHeading: Locator;
  readonly quantityText: Locator;
  readonly quantityPlusButton: Locator;
  readonly quantityMinusButton: Locator;
  readonly quantityInput: Locator;
  readonly addToCartButton: Locator;
  readonly checkoutButton: Locator;
  readonly colorOptions: Locator;
  readonly priceLabel: Locator;

  constructor(page: Page) {
    this.page = page;
    this.header = new Header(page);
    this.library = new Library(page)

    // Initialize product Page locators
    // this.productNameHeading = page.getByRole('heading', { name: product });
    this.colorHeading = page.getByRole('heading', { name: 'Color:' });
    this.quantityText = page.getByText('Quantity:');
    this.quantityPlusButton = page.locator('e-sec-plus-minus div').nth(1);
    this.quantityMinusButton = page.locator('e-sec-plus-minus div').nth(3);
    this.quantityInput = page.locator('input[name="quantity"]');
    this.addToCartButton = page.getByRole('button', { name: 'ADD TO CART' });
    this.colorOptions = page.locator('.productColor');
    this.priceLabel = page.getByRole('heading', { name: '$' });
    this.checkoutButton = page.getByRole('button', { name: 'CHECKOUT' });
  }


  async verifyProductPageisloaded(product: string) {
    await this.library.waitForLocatorToBeVisible(this.page.getByRole('heading', { name: product }))
    await expect(await this.page.getByRole('heading', { name: product })).toBeVisible();
    await expect(this.colorHeading).toBeVisible();
    await expect(this.addToCartButton).toBeVisible();
  }

  // /**
  //  * Verify if the searched product is displayed correctly
  //  * @param expectedProductName The expected product name
  //  */
  // async verifyProductDisplayed(expectedProductName: string) {
  //   await expect(this.productNameHeading).toBeVisible();
  //   const actualProductName = await this.productNameHeading.textContent();
  //   expect(actualProductName).toContain(expectedProductName);
  // }


  async getPriceOfTheProduct(): Promise<number> {
    const totalText = await this.priceLabel.textContent();
    // Match price pattern: dollar sign, digits with commas, decimal point
    const match = totalText?.match(/\$([0-9,]+\.\d{2})/);

    if (match && match[1]) {
      const priceWithoutCommas = match[1].replace(/,/g, '');
      return parseFloat(priceWithoutCommas);
    }

    return 0;
  }


  async selectColorByName(colorName: string) {
    const colorOption = this.page.locator(`.productColor[title="${colorName}"]`);
    if (await colorOption.first().isVisible()) {
      await colorOption.click();
    } else if (await colorOption.nth(1).isVisible()) {
      await colorOption.nth(1).click();
    } else {
      throw new Error(`Color option "${colorName}" not found`);
    }
  }

  /**
   * Increase quantity using the plus button
   * @param clickCount Number of times to click the plus button
   */
  async increaseQuantity(clickCount: number = 1) {
    for (let i = 0; i < clickCount; i++) {
      await this.quantityPlusButton.click();
    }
  }

  /**
   * Decrease quantity using the minus button
   * @param clickCount Number of times to click the minus button
   */
  async decreaseQuantity(clickCount: number = 1) {
    for (let i = 0; i < clickCount; i++) {
      await this.quantityMinusButton.click();
    }
  }

  /**
   * Set the quantity directly by typing into the input field
   * @param quantity The quantity to set
   */
  async setQuantity(quantity: number) {
    await this.quantityInput.click();
    await this.quantityInput.clear();
    await this.quantityInput.fill(quantity.toString());
  }


  async addToCart() {
    await this.addToCartButton.click();
    this.library.waitForLocatorToBeVisible(this.checkoutButton);
    // Wait for checkout button to be visible, indicating the cart popup has appeared
    await expect(this.checkoutButton).toBeVisible();
  }

  /**
   * Proceed to checkout from the cart popup
   */
  async proceedToCheckout() {
    await this.library.waitForLocatorToBeVisible(this.checkoutButton)
    await this.checkoutButton.click();
  }

  /**
   * Complete the full process of selecting a product and checking out
   * @param colorIndex The index of the color to select
   * @param quantity The quantity to set
   */
  async addProductToCartAndCheckout(colorName: string, quantity: number) {
    await this.selectColorByName(colorName);

    // Set quantity by using the plus button or direct input
    if (quantity <= 3) {
      await this.increaseQuantity(quantity - 1); // -1 because default is 1
    } else {
      await this.setQuantity(quantity);
    }

    await this.addToCart();
    await this.proceedToCheckout();
  }


}