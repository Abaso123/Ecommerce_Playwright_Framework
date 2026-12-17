
import { test, expect } from '@playwright/test';
import { ProductsApi } from '../../api/ProductsApi.js';

test.describe('E-commerce Products API Tests', () => {

    let productsApi;

    test.beforeEach(async ({ request }) => {
        productsApi = new ProductsApi(request);
    });

    test('Verify GET all products API', async () => {

        const response = await productsApi.getAllProducts();

        expect(response.status()).toBe(200);

        const responseBody = await response.json();

        expect(responseBody.products.length).toBeGreaterThan(0);

        console.log('Total Products:', responseBody.total);
    });

    test('Verify GET product by ID API', async () => {

        const response = await productsApi.getProductById(1);

        expect(response.status()).toBe(200);

        const responseBody = await response.json();

        expect(responseBody.id).toBe(1);
        expect(responseBody.title).toBeTruthy();

        console.log('Product Name:', responseBody.title);
    });

    test('Verify POST create product API', async () => {

        const productData = {
            title: 'iPhone 17',
            price: 999,
            description: 'Apple smartphone',
            category: 'smartphones'
        };

        const response = await productsApi.createProduct(productData);

        expect(response.status()).toBe(201);

        const responseBody = await response.json();

        expect(responseBody.title).toBe('iPhone 17');
        expect(responseBody.price).toBe(999);

        console.log('Created Product:', responseBody);
    });

    test('Verify PUT update product API', async () => {

    const updatedData = {
        title: 'Updated iPhone 17',
        price: 1200
    };

    const response = await productsApi.updateProduct(1, updatedData);

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody.id).toBe(1);
    expect(responseBody.title).toBe('Updated iPhone 17');
    expect(responseBody.price).toBe(1200);

    console.log('Updated Product:', responseBody);
});

test('Verify PATCH update product API', async () => {

    const updatedData = {
        title: 'Samsung Galaxy S26'
    };

    const response = await productsApi.patchProduct(1, updatedData);

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody.id).toBe(1);
    expect(responseBody.title).toBe('Samsung Galaxy S26');

    console.log('Patched Product:', responseBody);

});
test('Verify DELETE product API', async () => {

    const response = await productsApi.deleteProduct(1);

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody.id).toBe(1);
    expect(responseBody.isDeleted).toBe(true);
    expect(responseBody.deletedOn).toBeTruthy();

    console.log('Deleted Product:', responseBody);

});
test('Verify GET product with invalid ID', async () => {

    const response = await productsApi.getProductById(999999);

    expect(response.status()).toBe(404);

    console.log('Invalid product ID handled successfully');

});
test('Verify invalid API endpoint', async ({ request }) => {

    const response = await request.get(
        'https://dummyjson.com/invalid-endpoint'
    );

    expect(response.status()).toBe(404);

    console.log('Invalid endpoint handled successfully');

});

});
