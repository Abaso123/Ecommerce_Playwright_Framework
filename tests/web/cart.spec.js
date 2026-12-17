
import { test, expect } from '@playwright/test';

import { LoginPage } from '../../pages/LoginPage.js';
import { ProductPage } from '../../pages/ProductPage.js';
import { CartPage } from '../../pages/CartPage.js';

test.describe('Shopping Cart Tests', () => {

    let loginPage;
    let productPage;
    let cartPage;

    test.beforeEach(async ({ page }) => {

        loginPage = new LoginPage(page);
        productPage = new ProductPage(page);
        cartPage = new CartPage(page);

        await loginPage.navigateToLoginPage();

        await loginPage.login('standard_user', 'secret_sauce');

    });

    test('Verify add single product to cart @smoke', async ({ page }) => {

        await productPage.addProductToCart('Sauce Labs Backpack');

        expect(await productPage.getCartCount()).toBe(1);

        await productPage.openCart();

        await expect(cartPage.cartTitle).toHaveText('Your Cart');

        expect(await cartPage.getCartItemCount()).toBe(1);

    });

    test('Verify adding multiple products @regression', async () => {

        await productPage.addProductToCart('Sauce Labs Backpack');

        await productPage.addProductToCart('Sauce Labs Bike Light');

        expect(await productPage.getCartCount()).toBe(2);

    });

    test('Verify cart product name @regression', async () => {

        await productPage.addProductToCart('Sauce Labs Backpack');

        await productPage.openCart();

        const products = await cartPage.getCartProductNames();

        expect(products).toContain('Sauce Labs Backpack');

    });

    test('Verify remove product from cart @regression', async ({ page }) => {

        await productPage.addProductToCart('Sauce Labs Backpack');

        await productPage.openCart();

        await cartPage.removeProduct('Sauce Labs Backpack');

        expect(await cartPage.getCartItemCount()).toBe(0);

        await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);

    });

});
