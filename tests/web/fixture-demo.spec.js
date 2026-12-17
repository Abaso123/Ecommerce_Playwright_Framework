
import { test, expect } from '../fixtures/test-fixtures.js';

test.describe('Fixture Demo Tests', () => {

    test('Verify product listing using fixtures', async ({ productPage }) => {

        const count = await productPage.getProductCount();

        console.log('Total products:', count);

        expect(count).toBeGreaterThan(0);

    });

    test('Verify add product using fixtures', async ({ productPage, page }) => {

        await productPage.addProductToCart('Sauce Labs Backpack');

        expect(await productPage.getCartCount()).toBe(1);

    });

});
