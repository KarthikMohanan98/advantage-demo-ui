import { test, expect } from "@playwright/test";
import { PageManager } from "../utils/PageManager";
import { EXISTING_USERS, PRODUCTS } from "../testdata/testData";

test.describe("Cart and Check out flows", async () => {
    let pageManager: PageManager;
    test.beforeEach(async ({ page }) => {
        pageManager = new PageManager(page);
        await pageManager.goToAdvantageOnlineShopping();
    });

    test("Add product to cart and checkout from cart popup - loggedout redirection to login @checkoutwithoutLogin1", async () => {
        //go to the product page for a specific product
        await pageManager.library.goto(PRODUCTS.speaker.url);
        await pageManager.library.pageWaitForLoadState('networkidle');
        await pageManager.productPage.header.waitForLoaderToDissapear();

        await expect((await pageManager.library.getPageUrl()).includes(PRODUCTS.speaker.url)).toBeTruthy();
        //verify product page is loaded
        await pageManager.productPage.verifyProductPageisloaded(PRODUCTS.speaker.name);

        //select color and quantity
        await pageManager.productPage.selectColorByName(PRODUCTS.speaker.colorName);
        await pageManager.productPage.setQuantity(PRODUCTS.speaker.quantity);
        await pageManager.productPage.addToCart();
        //verify cart popup is displayed with checkout button
        await expect(pageManager.productPage.checkoutButton).toBeVisible();
        //add to cart
        await pageManager.productPage.header.hoverOverCart();
        //proceed to checkout
        await pageManager.productPage.proceedToCheckout();
        //verify checkout page is loaded with login and registration sections
        await expect((await pageManager.library.getPageUrl()).includes('login')).toBeTruthy();
        await pageManager.checkoutPage.verifyLoginSectionIsVisible();
        await pageManager.checkoutPage.verifyRegistrationSectionIsVisible();

    });

    test("Add product to cart and checkout from cart page - loggedout redirection to login @checkoutwithoutLogin2", async () => {
        //go to the product page for a specific product
        await pageManager.library.goto(PRODUCTS.speaker.url);
        await pageManager.library.pageWaitForLoadState('networkidle');
        await expect((await pageManager.library.getPageUrl()).includes(PRODUCTS.speaker.url)).toBeTruthy();
        //verify product page is loaded
        await pageManager.productPage.verifyProductPageisloaded(PRODUCTS.speaker.name);

        //select color and quantity
        await pageManager.productPage.selectColorByName(PRODUCTS.speaker.colorName);
        await pageManager.productPage.setQuantity(PRODUCTS.speaker.quantity);
        await pageManager.productPage.addToCart();

        await pageManager.productPage.header.clickCart();
        await pageManager.productPage.header.waitForLoaderToDissapear();
        //verify cart icon is updated with the number of items
        await pageManager.cartPage.verifyCartPageIsLoaded();
        await pageManager.cartPage.verifyProductInCart(PRODUCTS.speaker.name);
        await expect(pageManager.cartPage.productQuantityCell).toHaveText(PRODUCTS.speaker.quantity.toString());
        //proceed to checkout
        await pageManager.cartPage.proceedToCheckout();
        //verify checkout page is loaded with login and registration sections
        await expect((await pageManager.library.getPageUrl()).includes('login')).toBeTruthy();
        await pageManager.checkoutPage.verifyOrderPaymentAndSummaryisDisplayed();
        await pageManager.checkoutPage.verifyLoginSectionIsVisible();
        await pageManager.checkoutPage.verifyRegistrationSectionIsVisible();

    });

    test("Add product to cart and checkout from cart popup - logged in redirection to Payment @checkoutwithLogin1", async () => {
        //login to the application
        await pageManager.homePage.header.clickUserMenu();
        await pageManager.loginPage.verifyLoginPage();
        await pageManager.loginPage.login(EXISTING_USERS.user1.username, EXISTING_USERS.user1.password);
        await expect(pageManager.homePage.header.userMenuLabel).toContainText(EXISTING_USERS.user1.username);

        //go to the product page for a specific product
        await pageManager.library.goto(PRODUCTS.speaker.url);
        await pageManager.library.pageWaitForLoadState('networkidle');
        await expect((await pageManager.library.getPageUrl()).includes(PRODUCTS.speaker.url)).toBeTruthy();

        //verify product page is loaded
        await pageManager.productPage.verifyProductPageisloaded(PRODUCTS.speaker.name);
        const productPrice = await pageManager.productPage.getPriceOfTheProduct();
        //select color and quantity
        await pageManager.productPage.selectColorByName(PRODUCTS.speaker.colorName);
        await pageManager.productPage.setQuantity(PRODUCTS.speaker.quantity);
        await pageManager.productPage.addToCart();
        //verify cart popup is displayed with checkout button
        await pageManager.productPage.header.hoverOverCart()
        await expect(pageManager.productPage.checkoutButton).toBeVisible();

        //proceed to checkout
        await pageManager.productPage.proceedToCheckout();
        await pageManager.productPage.header.waitForLoaderToDissapear();

        //verify checkout page is loaded with user details
        await expect((await pageManager.library.getPageUrl()).includes('/orderPayment')).toBeTruthy();
        await pageManager.checkoutPage.verifyCheckoutPageIsLoaded();
        await pageManager.checkoutPage.verifyShippingDetails(EXISTING_USERS.user1.userDetails);
        await pageManager.checkoutPage.proceedToPayment()

        await pageManager.checkoutPage.verifyPaymentMethodTab();
        await pageManager.checkoutPage.selectSafepayPayment();
        await pageManager.checkoutPage.safePay(EXISTING_USERS.user1.safePayCreds)
        await pageManager.checkoutPage.verifyOrderConfirmation();

    })


    test("Add product to cart and checkout from cart page - logged in redirection to Payment @checkoutwithLogin2", async () => {
        //login to the application
        await pageManager.homePage.header.clickUserMenu();
        await pageManager.loginPage.verifyLoginPage();
        await pageManager.loginPage.login(EXISTING_USERS.user1.username, EXISTING_USERS.user1.password);
        await expect(pageManager.homePage.header.userMenuLabel).toContainText(EXISTING_USERS.user1.username);
        await pageManager.homePage.header.removeItemFromCart()
        //go to the product page for a specific product
        await pageManager.library.goto(PRODUCTS.speaker.url);
        await pageManager.library.pageWaitForLoadState('networkidle');
        await expect((await pageManager.library.getPageUrl()).includes(PRODUCTS.speaker.url)).toBeTruthy();

        //verify product page is loaded
        await pageManager.productPage.verifyProductPageisloaded(PRODUCTS.speaker.name);
        const productPrice = await pageManager.productPage.getPriceOfTheProduct();
        //select color and quantity
        await pageManager.productPage.selectColorByName(PRODUCTS.speaker.colorName);
        await pageManager.productPage.setQuantity(PRODUCTS.speaker.quantity);
        await pageManager.productPage.addToCart();
        await pageManager.productPage.header.clickCart();

        await pageManager.productPage.header.waitForLoaderToDissapear();
        //verify cart icon is updated with the items
        await pageManager.cartPage.verifyCartPageIsLoaded();
        await pageManager.cartPage.verifyProductInCart(PRODUCTS.speaker.name);
        await expect(pageManager.cartPage.productQuantityCell).toHaveText(PRODUCTS.speaker.quantity.toString());
        //verify total price is displayed
        const totalPrice = await pageManager.cartPage.getTotalPrice();
        expect(totalPrice).toBe(productPrice * PRODUCTS.speaker.quantity);
        //proceed to checkout
        await pageManager.cartPage.proceedToCheckout();
        //verify checkout page is loaded with user details
        await expect((await pageManager.library.getPageUrl()).includes('/orderPayment')).toBeTruthy();
        await pageManager.checkoutPage.verifyCheckoutPageIsLoaded();
        await pageManager.checkoutPage.verifyShippingDetails(EXISTING_USERS.user1.userDetails);
        await pageManager.checkoutPage.proceedToPayment()

        await pageManager.checkoutPage.verifyPaymentMethodTab();
        await pageManager.checkoutPage.selectMasterCreditPayment();
        await pageManager.checkoutPage.masterCardPay(EXISTING_USERS.user1.masterCard)
        await pageManager.checkoutPage.verifyOrderConfirmation();

    })

})