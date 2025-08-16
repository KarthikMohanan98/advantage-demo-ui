import { test, expect } from "@playwright/test";
import { PageManager } from "../utils/PageManager";
import { generateRandomUser } from "../testdata/testData";

test.describe("Create New Account", () => {
  let pageManager: PageManager;

  test.beforeEach(async ({ page }) => {
    pageManager = new PageManager(page);
    await pageManager.goToAdvantageOnlineShopping();
  });

  test("Create new account for a customer @createAccount", async () => {

    // Click on user menu and navigate to login page
    await pageManager.homePage.header.clickUserMenu();
    await pageManager.loginPage.verifyLoginPage();
    // navigate to "Create New Account" page
    await pageManager.loginPage.navigateToCreateAccount();
    await pageManager.createAccountPage.verifyCreateAccountPage();

    // Fill in the registration form with random user details
    const newUser = generateRandomUser();
    await pageManager.createAccountPage.fillRegistrationForm(newUser);
    await pageManager.createAccountPage.register();

    // Verify redirected to home page with user is loggedin
    await pageManager.homePage.verifyAllLinksAreVisibleInHome();
    await expect(pageManager.homePage.header.userMenuLabel).toContainText(newUser.username);
    await pageManager.homePage.header.verifyUserIsLoggedIn()
    // Sign out
    await pageManager.homePage.header.userSignOut();

    // Verify user is signed out
    await expect(pageManager.homePage.header.userMenuLabel).toHaveText("");


  })
});