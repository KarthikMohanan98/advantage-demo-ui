import { Page, Locator, expect } from '@playwright/test';
import { Header } from '../components/Header';

export class LoginPage {

  readonly header: Header;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly closeButton: Locator;
  readonly signInWithFacebookButton: Locator;
  readonly usernameInput: Locator;
  readonly rememberMeCheckbox: Locator;
  readonly forgotPasswordLink: Locator;
  readonly createNewAccountLink: Locator;
  readonly signInResultMessage: Locator;
  readonly errorUsername: Locator;
  readonly errorPassword: Locator;

  constructor(page: Page) {

    this.loginButton = page.getByRole('button', { name: 'SIGN IN' });
    this.closeButton = page.locator('login-modal').getByRole('img')
    this.signInWithFacebookButton = page.getByText('SIGN IN WITH FACEBOOK');
    this.usernameInput = page.locator('input[name="username"]');
    this.passwordInput = page.locator('input[name="password"]')
    this.rememberMeCheckbox = page.getByRole('checkbox');
    this.forgotPasswordLink = page.getByRole('link', { name: 'Forgot your password?' });
    this.createNewAccountLink = page.getByRole('link', { name: 'CREATE NEW ACCOUNT' });
    this.signInResultMessage = page.locator('#signInResultMessage')
    this.errorUsername = page.locator("//input[@name='username']/following-sibling::label")
    this.errorPassword = page.locator("//input[@name='password']/following-sibling::label")
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  //force login - for cases where the login button is not interactable
  async forceToLogin(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    // Force click to login button as the button is not interactable
    await this.loginButton.dispatchEvent('click', { force: true });
  }

  async closeLoginPage() {
    await this.closeButton.click();
  }


  async rememberMeCheckBox(check: boolean = true) {
    if (check) {
      await this.rememberMeCheckbox.check();
    } else {
      await this.rememberMeCheckbox.uncheck();
    }
  }

  async navigateToForgotPassword() {
    await this.forgotPasswordLink.click()
  }

  async navigateToCreateAccount() {
    await this.createNewAccountLink.click()
  }

  async verifyLoginPage() {
    await expect(this.usernameInput).toBeVisible();
    await expect(this.passwordInput).toBeVisible()
    await expect(this.closeButton).toBeVisible();
    await expect(this.createNewAccountLink).toBeVisible();
    await expect(this.loginButton).toBeVisible()
    await expect(this.forgotPasswordLink).toBeVisible()
    await expect(this.rememberMeCheckbox).toBeVisible()
    await expect(this.signInWithFacebookButton).toBeVisible()
  }
}