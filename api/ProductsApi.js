
export class ProductsApi {

    constructor(request) {
        this.request = request;
        this.baseURL = 'https://dummyjson.com';
    }

    async getAllProducts() {
        return await this.request.get(`${this.baseURL}/products`);
    }

    async getProductById(id) {
        return await this.request.get(`${this.baseURL}/products/${id}`);
    }
    async createProduct(productData) {
        return await this.request.post(`${this.baseURL}/products/add`, {
            data: productData
        });
    }

    async updateProduct(id, productData) {
        return await this.request.put(
            `${this.baseURL}/products/${id}`,
            {
                data: productData
            }
        );
    }

    async patchProduct(id, productData) {
    return await this.request.patch(
        `${this.baseURL}/products/${id}`,
        {
            data: productData
        }
    );
}
async deleteProduct(id) {
    return await this.request.delete(
        `${this.baseURL}/products/${id}`
    );
}
}

