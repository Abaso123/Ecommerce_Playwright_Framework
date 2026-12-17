
import { test, expect } from '@playwright/test';

test('Verify home page loads successfully', async ({ page }) => {

    await page.goto('/');

    console.log('Page URL:', page.url());
    console.log('Page Title:', await page.title());

    await expect(page).toHaveTitle(/Swag Labs/i);

    await expect(
        page.locator('[data-test="login-button"]')
    ).toBeVisible();

    console.log('Login page loaded successfully');

});
