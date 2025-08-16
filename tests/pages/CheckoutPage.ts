import { Page, Locator, expect } from '@playwright/test';
import { Header } from '../components/Header';
import { Library } from '../utils/Library';

export class CheckoutPage {
    readonly page: Page;
    readonly header: Header;
    readonly library: Library;

    readonly orderPaymentHeading: Locator;
    readonly orderSummaryHeading: Locator;
    readonly shippingDetailsStep: Locator;
    readonly paymentMethodStep: Locator;
    readonly productLink: Locator;
    readonly userDetails: Locator;
    readonly editShippingDetailsLink: Locator;
    readonly nextButton: Locator;
    readonly backToShippingLink: Locator;
    readonly shippingByText: Locator;
    readonly totalPriceLabel: Locator;
    readonly choosePaymentText: Locator;
    readonly safepayOption: Locator;
    readonly masterCreditOption: Locator;
    readonly noticeHeading: Locator;
    readonly creditCardInput: Locator;
    readonly cvv: Locator;
    readonly cardholderNameInput: Locator;
    readonly saveChangesCheckbox: Locator;
    readonly alreadyHaveAccountText: Locator;
    readonly newUserCreateAccountText: Locator;
    readonly registrationButton: Locator;
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly forgotPasswordLink: Locator;
    readonly safeUsername: Locator;
    readonly safePassword: Locator;
    readonly expiryMonth: Locator;
    readonly expiryYear: Locator;
    readonly safePayNow: Locator;
    readonly masterPayNow: Locator;
    readonly orderConfirmationLabel: Locator;

    constructor(page: Page) {
        this.page = page;
        this.header = new Header(page);
        this.library = new Library(page);

        this.orderPaymentHeading = page.getByRole('heading', { name: 'ORDER PAYMENT' });
        this.orderSummaryHeading = page.getByRole('heading', { name: 'ORDER SUMMARY' });
        this.shippingDetailsStep = page.getByText('1. SHIPPING DETAILS');
        this.paymentMethodStep = page.getByText('2. PAYMENT METHOD');
        // this.productLink = page.getByRole('link', { name: 'BOSE SOUNDLINK BLUETOOTH SP' });
        this.userDetails = page.locator('#userDetails');
        this.editShippingDetailsLink = page.getByRole('link', { name: 'Edit shipping details' });
        this.nextButton = page.getByRole('button', { name: 'NEXT' });
        this.backToShippingLink = page.getByRole('link', { name: 'Back to shipping details' });

        this.shippingByText = page.getByText('SHIPPING BY:');
        this.totalPriceLabel = page.locator('label').filter({ hasText: 'TOTAL $' }).locator('span');
        this.choosePaymentText = page.getByText('Choose payment method below');
        this.safepayOption = page.getByRole('img', { name: 'Safepay' });
        this.masterCreditOption = page.getByRole('img', { name: 'Master credit' });
        this.noticeHeading = page.getByRole('heading', { name: 'Notice' });
        this.creditCardInput = page.locator('#creditCard');
        this.cvv = page.locator('name="cvv_number"');
        this.cardholderNameInput = page.locator('input[name="cardholder_name"]');
        this.expiryMonth = page.locator('select[name="mmListbox"]').first();
        this.expiryYear = page.locator('select[name="yyyyListbox"]').first();
        this.saveChangesCheckbox = page.getByText('Save changes in profile for').nth(2);
        this.safeUsername = page.locator('input[name="safepay_username"]').first();
        this.safePassword = page.locator('input[name="safepay_password"]')
        this.alreadyHaveAccountText = page.getByText('Already have an account?');
        this.newUserCreateAccountText = page.getByText('New user? Create your account');
        this.registrationButton = page.getByRole('button', { name: 'REGISTRATION' });
        this.usernameInput = page.locator('input[name="usernameInOrderPayment"]');
        this.passwordInput = page.locator('input[name="passwordInOrderPayment"]');
        this.forgotPasswordLink = page.locator('#Forgot_your_password');
        this.loginButton = page.getByRole('button', { name: 'LOGIN' });

        this.safePayNow = page.locator('#pay_now_btn_SAFEPAY').first()
        this.masterPayNow = page.locator('#pay_now_btn_ManualPayment').first();
        this.orderConfirmationLabel = page.getByRole('heading', { name: 'Thank you for buying with' });

    }

    async verifyCheckoutPageIsLoaded() {
        await this.verifyOrderPaymentAndSummaryisDisplayed()
        await expect(this.shippingDetailsStep).toBeVisible();
        await expect(this.paymentMethodStep).toBeVisible();
        await expect(this.userDetails).toBeVisible();
        await expect(this.editShippingDetailsLink).toBeVisible();
        await expect(this.nextButton).toBeVisible();
    }

    async proceedToPayment() {
        await this.nextButton.click();
    }
    async goBackToShippingDetails() {
        await this.backToShippingLink.click();
    }

    async getTotalPrice(): Promise<number> {
        const priceText = await this.totalPriceLabel.textContent();
        if (!priceText) return 0;
        const match = priceText.match(/[\d,]+\.\d{2}/);
        if (match) {
            return parseFloat(match[0].replace(/,/g, ''));
        }
        return 0;
    }



    async selectSafepayPayment() {
        await this.safepayOption.click();
        await expect(this.safeUsername).toBeVisible();
        await expect(this.safePassword).toBeVisible();
    }

    async safePay(safePayCreds: {
        username: string;
        password: string;
    }) {
        await this.safeUsername.fill(safePayCreds.username)
        await this.safePassword.fill(safePayCreds.password)
        await this.safePayNow.click()
    }

    async selectMasterCreditPayment() {
        await this.masterCreditOption.click();
        // Wait for credit card form to appear
        await expect(this.creditCardInput).toBeVisible();
        await expect(this.cardholderNameInput).toBeVisible();
        await expect(this.cvv).toBeVisible();
        await expect(this.expiryMonth).toBeVisible();
        await expect(this.expiryYear).toBeVisible();
    }

    async masterCardPay(masterCard: {
        cardNumber: string;
        cvv: string;
        expiryMonth: string;
        expiryYear: string;
        cardholderName: string;
    }) {
        if (await this.creditCardInput.isHidden()) {
            await this.masterPayNow.click();
            return;
        }

        await this.creditCardInput.fill(masterCard.cardNumber)
        await this.cvv.fill(masterCard.cvv);
        await this.expiryMonth.selectOption(masterCard.expiryMonth);
        await this.expiryYear.selectOption(masterCard.expiryYear);
        await this.cardholderNameInput.fill(masterCard.cardholderName);

        await this.masterPayNow.click();

    }

    async verifyPaymentMethodTab() {
        await expect(this.choosePaymentText).toBeVisible();
        await expect(this.safepayOption).toBeVisible();
        await expect(this.masterCreditOption).toBeVisible();
        await expect(this.noticeHeading).toBeVisible();
        await expect(this.backToShippingLink).toBeVisible();
    }


    async verifyLoginSectionIsVisible() {
        await expect(this.alreadyHaveAccountText).toBeVisible();
        await expect(this.usernameInput).toBeVisible();
        await expect(this.passwordInput).toBeVisible();
        await expect(this.forgotPasswordLink).toBeVisible();
    }


    async verifyRegistrationSectionIsVisible() {
        await expect(this.newUserCreateAccountText).toBeVisible();
        await expect(this.registrationButton).toBeVisible();
    }

    async verifyOrderPaymentAndSummaryisDisplayed() {
        await expect(this.orderPaymentHeading).toBeVisible();
        await expect(this.orderSummaryHeading).toBeVisible();
    }

    async verifyShippingDetails(userDetails: {
        firstName: string;
        lastName: string;
        address: string;
        city: string;
        country: string;
        state: string;
        postalCode: string;
        phoneNumber: string;
        email?: string;
    }) {
        await expect(this.userDetails).toContainText(userDetails.firstName);
        await expect(this.userDetails).toContainText(userDetails.lastName);
        await expect(this.userDetails).toContainText(userDetails.address);
        await expect(this.userDetails).toContainText(userDetails.city);
        await expect(this.userDetails).toContainText(userDetails.country);
        await expect(this.userDetails).toContainText(userDetails.state);
        await expect(this.userDetails).toContainText(userDetails.postalCode);
        await expect(this.userDetails).toContainText(userDetails.phoneNumber);
    }


    async loginDuringCheckout(username: string, password: string) {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

    async verifyOrderConfirmation() {
        this.header.waitForLoaderToDissapear();
        this.library.waitForLocatorToBeVisible(this.orderConfirmationLabel)
        await expect(this.orderConfirmationLabel).toBeVisible();
    }

}