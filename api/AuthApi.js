
export class AuthApi {

    constructor(request) {
        this.request = request;
        this.baseURL = 'https://dummyjson.com';
    }

    async login(credentials) {
        return await this.request.post(
            `${this.baseURL}/auth/login`,
            {
                data: credentials
            }
        );
    }

    async getUserProfile(token) {
        return await this.request.get(
            `${this.baseURL}/auth/me`,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );
    }

    async getProfileWithInvalidToken() {
        return await this.request.get(
            `${this.baseURL}/auth/me`,
            {
                headers: {
                    Authorization: 'Bearer invalid_token'
                }
            }
        );
    }
}
