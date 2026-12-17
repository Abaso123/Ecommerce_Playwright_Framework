
import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage.js';

test.describe('SauceDemo Login Tests', () => {

    let loginPage;

    test.beforeEach(async ({ page }) => {

        loginPage = new LoginPage(page);

        await loginPage.navigateToLoginPage();

    });

    test('Verify successful login @smoke', async ({ page }) => {

        await loginPage.login('standard_user', 'secret_sauce');

        await expect(page).toHaveURL(/inventory.html/);

        await expect(
            page.locator('.title')
        ).toHaveText('Products');

    });

    test('Verify invalid login @regression', async ({ page }) => {

        await loginPage.login('invalid_user', 'wrong_password');

        await expect(loginPage.errorMessage).toBeVisible();

        await expect(loginPage.errorMessage)
            .toContainText('Username and password do not match');

    });

});
