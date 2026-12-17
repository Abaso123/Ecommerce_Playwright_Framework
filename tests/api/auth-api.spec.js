
import { test, expect } from '@playwright/test';
import { AuthApi } from '../../api/AuthApi.js';

test.describe('E-commerce API Authentication', () => {

    let authApi;
    let accessToken;

    test.beforeEach(async ({ request }) => {
        authApi = new AuthApi(request);
    });

    test('Verify successful login API', async () => {

        const credentials = {
            username: 'emilys',
            password: 'emilyspass',
            expiresInMins: 30
        };

        const response = await authApi.login(credentials);

        expect(response.status()).toBe(200);

        const responseBody = await response.json();

        expect(responseBody.accessToken).toBeTruthy();
        expect(responseBody.username).toBe('emilys');

        accessToken = responseBody.accessToken;

        console.log('Login successful');
    });

    test('Verify authenticated user profile API', async () => {

        const loginResponse = await authApi.login({
            username: 'emilys',
            password: 'emilyspass'
        });

        expect(loginResponse.status()).toBe(200);

        const loginData = await loginResponse.json();

        const response = await authApi.getUserProfile(
            loginData.accessToken
        );

        expect(response.status()).toBe(200);

        const profile = await response.json();

        expect(profile.username).toBe('emilys');

        console.log('Authenticated user:', profile.username);
    });

    test('Verify invalid token authentication', async () => {

        const response =
            await authApi.getProfileWithInvalidToken();

        expect(response.status()).toBe(401);

        console.log('Invalid token rejected successfully');
    });

});
