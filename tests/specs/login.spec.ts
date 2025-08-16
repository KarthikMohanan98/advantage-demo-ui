import { test, expect } from "@playwright/test";
import { PageManager } from "../utils/PageManager";
import { EXISTING_USERS, INVALID_LOGINS } from "../testdata/testData";

test.describe.only("Login", () => {
    let pageManager: PageManager;

    test.beforeEach(async ({ page }) => {
        pageManager = new PageManager(page);
        await pageManager.goToAdvantageOnlineShopping();
    });

    test("Login with valid credentials @validLogin", async () => {

        // Click on user menu and navigate to login page
        await pageManager.homePage.header.clickUserMenu();
        await pageManager.loginPage.verifyLoginPage();

        // Perform login
        await pageManager.loginPage.login(EXISTING_USERS.user1.username, EXISTING_USERS.user1.password);

        //verify user is logged in
        await expect(pageManager.homePage.header.userMenuLabel).toContainText(EXISTING_USERS.user1.username);

        await pageManager.homePage.header.verifyUserIsLoggedIn();

        // Sign out
        await pageManager.homePage.header.userSignOut();

        // Verify user is signed out
        await expect(pageManager.homePage.header.userMenuLabel).toHaveText("");
    });

    test("Login with invalid user name and valid password @invalidLogin", async () => {

        // Click on user menu and navigate to login page
        await pageManager.homePage.header.clickUserMenu();
        await pageManager.loginPage.verifyLoginPage();

        // Perform login with invalid credentials
        await pageManager.loginPage.login(INVALID_LOGINS.wrongUsername.username, INVALID_LOGINS.wrongUsername.password);
        await expect(pageManager.loginPage.signInResultMessage).toHaveText(INVALID_LOGINS.wrongUsername.errorMessage);
    });

    test("Login with valid username and invalid password @invalidLogin", async () => {

        // Click on user menu and navigate to login page
        await pageManager.homePage.header.clickUserMenu();
        await pageManager.loginPage.verifyLoginPage();

        // Perform login with invalid credentials
        await pageManager.loginPage.login(INVALID_LOGINS.wrongPassword.username, INVALID_LOGINS.wrongPassword.password);
        await expect(pageManager.loginPage.signInResultMessage).toHaveText(INVALID_LOGINS.wrongPassword.errorMessage);

    })

    test("Login with empty username @invalidLogin", async () => {

        // Click on user menu and navigate to login page
        await pageManager.homePage.header.clickUserMenu();
        await pageManager.loginPage.verifyLoginPage();
        // Perform login with empty username
        await pageManager.loginPage.forceToLogin(INVALID_LOGINS.emptyUsername.username, INVALID_LOGINS.emptyUsername.password);
        await expect(pageManager.loginPage.loginButton).toBeDisabled();
        await expect(pageManager.loginPage.errorUsername).toHaveText(INVALID_LOGINS.emptyUsername.errorMessage);
    });

    test("Login with empty password @invalidLogin", async () => {
        // Click on user menu and navigate to login page
        await pageManager.homePage.header.clickUserMenu();
        await pageManager.loginPage.verifyLoginPage();
        // Perform login with empty password
        await pageManager.loginPage.forceToLogin(INVALID_LOGINS.emptyPassword.username, INVALID_LOGINS.emptyPassword.password);
        await expect(pageManager.loginPage.loginButton).toBeDisabled();
    });

    test("Login with empty username and password @invalidLogin", async () => {
        // Click on user menu and navigate to login page
        await pageManager.homePage.header.clickUserMenu();
        await pageManager.loginPage.verifyLoginPage();
        // Perform login with empty username and password
        await pageManager.loginPage.forceToLogin(INVALID_LOGINS.emptyFields.username, INVALID_LOGINS.emptyFields.password);
        await expect(pageManager.loginPage.loginButton).toBeDisabled();
        await expect(pageManager.loginPage.errorUsername).toHaveText(INVALID_LOGINS.emptyFields.errorMessage);
    });
});