import { test as base, expect } from '@playwright/test';

import { LoginPage } from '../../pages/LoginPage.js';
import { ProductPage } from '../../pages/ProductPage.js';
import { CartPage } from '../../pages/CartPage.js';
import { CheckoutPage } from '../../pages/CheckoutPage.js';

export const test = base.extend({

    loginPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page);

        await loginPage.navigateToLoginPage();

        await use(loginPage);
    },

    productPage: async ({ page, loginPage }, use) => {
        await loginPage.login('standard_user', 'secret_sauce');

        const productPage = new ProductPage(page);

        await use(productPage);
    },

    cartPage: async ({ page, productPage }, use) => {
        const cartPage = new CartPage(page);

        await use(cartPage);
    },

    checkoutPage: async ({ page }, use) => {
        const checkoutPage = new CheckoutPage(page);

        await use(checkoutPage);
    }

});

export { expect };