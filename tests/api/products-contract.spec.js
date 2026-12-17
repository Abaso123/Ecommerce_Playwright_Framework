
import { test, expect } from '@playwright/test';

test('Verify product API response structure', async ({ request }) => {

    const response = await request.get(
        'https://dummyjson.com/products'
    );

    expect(response.status()).toBe(200);

    const data = await response.json();

    expect(data.products.length).toBeGreaterThan(0);

    const product = data.products[0];

    expect(product).toHaveProperty('id');
    expect(product).toHaveProperty('title');
    expect(product).toHaveProperty('price');
    expect(product).toHaveProperty('category');

    expect(typeof product.id).toBe('number');
    expect(typeof product.title).toBe('string');
    expect(typeof product.price).toBe('number');

    console.log('API Product:', product.title);
    console.log('Product Price:', product.price);

});
