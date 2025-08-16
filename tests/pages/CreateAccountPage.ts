import { Page, Locator, expect } from '@playwright/test';
import { Header } from '../components/Header';

export class CreateAccountPage {
    readonly header: Header;
    readonly createAccountHeading: Locator;
    readonly accountDetailsHeading: Locator;
    readonly usernameInput: Locator;
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly confirmPasswordInput: Locator;
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly phoneNumberInput: Locator;
    readonly countryDropdown: Locator;
    readonly cityInput: Locator;
    readonly addressInput: Locator;
    readonly stateInput: Locator;
    readonly postalCodeInput: Locator;
    readonly allowOffersCheckbox: Locator;
    readonly agreeCheckbox: Locator;
    readonly alreadyHaveAccountLink: Locator;
    readonly registerButton: Locator;

    constructor(page: Page) {
        this.createAccountHeading = page.getByRole('heading', { name: 'CREATE ACCOUNT' });
        this.accountDetailsHeading = page.getByRole('heading', { name: 'ACCOUNT DETAILS' });
        this.usernameInput = page.locator('input[name="usernameRegisterPage"]');
        this.emailInput = page.locator('input[name="emailRegisterPage"]');
        this.passwordInput = page.locator('input[name="passwordRegisterPage"]');
        this.confirmPasswordInput = page.locator('input[name="confirm_passwordRegisterPage"]');
        this.firstNameInput = page.locator('input[name="first_nameRegisterPage"]');
        this.lastNameInput = page.locator('input[name="last_nameRegisterPage"]');
        this.phoneNumberInput = page.locator('input[name="phone_numberRegisterPage"]');
        this.countryDropdown = page.getByRole('listbox');
        this.cityInput = page.locator('input[name="cityRegisterPage"]');
        this.addressInput = page.locator('input[name="addressRegisterPage"]');
        this.stateInput = page.locator('input[name="state_/_province_/_regionRegisterPage"]');
        this.postalCodeInput = page.locator('input[name="postal_codeRegisterPage"]');
        this.allowOffersCheckbox = page.locator('input[name="allowOffersPromotion"]');
        this.agreeCheckbox = page.locator('input[name="i_agree"]');
        this.alreadyHaveAccountLink = page.getByRole('link', { name: 'ALREADY HAVE AN ACCOUNT?' });
        this.registerButton = page.getByRole('button', { name: 'REGISTER' });
    }

    async verifyCreateAccountPage() {
        await expect(this.createAccountHeading).toBeVisible();
        await expect(this.accountDetailsHeading).toBeVisible();
        await expect(this.usernameInput).toBeVisible();
        await expect(this.emailInput).toBeVisible();
        await expect(this.passwordInput).toBeVisible();
        await expect(this.confirmPasswordInput).toBeVisible();
        await expect(this.firstNameInput).toBeVisible();
        await expect(this.lastNameInput).toBeVisible();
        await expect(this.phoneNumberInput).toBeVisible();
        await expect(this.countryDropdown).toBeVisible();
        await expect(this.cityInput).toBeVisible();
        await expect(this.addressInput).toBeVisible();
        await expect(this.stateInput).toBeVisible();
        await expect(this.postalCodeInput).toBeVisible();
        await expect(this.allowOffersCheckbox).toBeVisible();
        await expect(this.agreeCheckbox).toBeVisible();
        await expect(this.alreadyHaveAccountLink).toBeVisible();
        await expect(this.registerButton).toBeVisible();
    }

    async fillRegistrationForm(userData: {
        username: string,
        email: string,
        password: string,
        firstName: string,
        lastName: string,
        phoneNumber: string,
        country: string,
        city: string,
        address: string,
        state: string,
        postalCode: string,
        allowOffers?: boolean,
        agree?: boolean
    }) {
        await this.usernameInput.fill(userData.username);
        await this.emailInput.fill(userData.email);
        await this.passwordInput.fill(userData.password);
        await this.confirmPasswordInput.fill(userData.password);
        await this.firstNameInput.fill(userData.firstName);
        await this.lastNameInput.fill(userData.lastName);
        await this.phoneNumberInput.fill(userData.phoneNumber);
        await this.countryDropdown.selectOption(userData.country);
        await this.cityInput.fill(userData.city);
        await this.addressInput.fill(userData.address);
        await this.stateInput.fill(userData.state);
        await this.postalCodeInput.fill(userData.postalCode);

        if (userData.allowOffers === true) {
            await this.allowOffersCheckbox.check();
        } else {
            await this.allowOffersCheckbox.uncheck();
        }

        if (userData.agree !== false) {
            await this.agreeCheckbox.check();
        }
    }

    async register() {
        await this.registerButton.click();
    }

    async navigateToLogin() {
        await this.alreadyHaveAccountLink.click();
    }
}