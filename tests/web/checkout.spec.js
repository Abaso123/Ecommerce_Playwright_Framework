
import { test, expect } from '@playwright/test';

import { LoginPage } from '../../pages/LoginPage.js';
import { ProductPage } from '../../pages/ProductPage.js';
import { CartPage } from '../../pages/CartPage.js';
import { CheckoutPage } from '../../pages/CheckoutPage.js';

test.describe('E-commerce Checkout Tests', () => {

    let loginPage;
    let productPage;
    let cartPage;
    let checkoutPage;

    test.beforeEach(async ({ page }) => {

        loginPage = new LoginPage(page);
        productPage = new ProductPage(page);
        cartPage = new CartPage(page);
        checkoutPage = new CheckoutPage(page);

        await loginPage.navigateToLoginPage();

        await loginPage.login('standard_user', 'secret_sauce');

        await productPage.addProductToCart('Sauce Labs Backpack');

        await productPage.openCart();

        await cartPage.clickCheckout();

    });

    test('Verify checkout information page @smoke', async ({ page }) => {

        await expect(page).toHaveURL(/checkout-step-one/);

        await checkoutPage.enterCustomerInformation(
            'Abaso',
            'Bhosale',
            '560001'
        );

        await checkoutPage.continueToOverview();

        await expect(page).toHaveURL(/checkout-step-two/);

    });

    test('Verify order summary @regression', async () => {

        await checkoutPage.enterCustomerInformation(
            'Abaso',
            'Bhosale',
            '560001'
        );

        await checkoutPage.continueToOverview();

        expect(await checkoutPage.getOrderItemCount()).toBe(1);

        await expect(checkoutPage.itemTotal).toContainText('29.99');

    });

    test('Verify successful order placement @e2e', async ({ page }) => {

        await checkoutPage.enterCustomerInformation(
            'Abaso',
            'Bhosale',
            '560001'
        );

        await checkoutPage.continueToOverview();

        await checkoutPage.finishOrder();

        await expect(checkoutPage.confirmationMessage)
            .toHaveText('Thank you for your order!');

        await expect(page).toHaveURL(/checkout-complete/);

    });

});
