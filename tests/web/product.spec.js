
import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage.js';
import { ProductPage } from '../../pages/ProductPage.js';

test.describe('Product Listing Tests', () => {

    let loginPage;
    let productPage;

    test.beforeEach(async ({ page }) => {

        loginPage = new LoginPage(page);
        productPage = new ProductPage(page);

        await loginPage.navigateToLoginPage();

        await loginPage.login('standard_user', 'secret_sauce');

    });

    test('Verify product listing @smoke', async ({ page }) => {

        await expect(productPage.productTitle)
            .toHaveText('Products');

        const count = await productPage.getProductCount();

        console.log('Total Products:', count);

        expect(count).toBeGreaterThan(0);

    });

    test('Verify product names @regression', async () => {

        const products = await productPage.getProductNames();

        console.log('Available Products:', products);

        expect(products.length).toBeGreaterThan(0);

    });

    test('Verify product sorting A to Z @regression', async () => {

        await productPage.sortProducts('az');

        const products = await productPage.getProductNames();

        const sortedProducts = [...products].sort((a, b) =>
            a.localeCompare(b)
        );

        expect(products).toEqual(sortedProducts);

    });

    test('Verify product sorting Z to A @regression', async () => {

        await productPage.sortProducts('za');

        const products = await productPage.getProductNames();

        const sortedProducts = [...products].sort((a, b) =>
            b.localeCompare(a)
        );

        expect(products).toEqual(sortedProducts);

    });

});
