
export class CartPage {

    constructor(page) {

        this.page = page;

        this.cartTitle = page.locator('.title');
        this.cartItems = page.locator('.cart_item');
        this.productNames = page.locator('.inventory_item_name');
        this.productPrices = page.locator('.inventory_item_price');

        this.checkoutButton = page.locator('[data-test="checkout"]');

    }

    async getCartItemCount() {
        return await this.cartItems.count();
    }

    async getCartProductNames() {
        return await this.productNames.allTextContents();
    }

    async removeProduct(productName) {

        const product = this.page.locator('.cart_item')
            .filter({ hasText: productName });

        await product.locator('button').click();
    }

    async clickCheckout() {
        await this.checkoutButton.click();
    }

}
