
export class ProductPage {

    constructor(page) {

        this.page = page;

        // Product locators
        this.productTitle = page.locator('.title');
        this.productItems = page.locator('.inventory_item');
        this.productNames = page.locator('.inventory_item_name');
        this.productPrices = page.locator('.inventory_item_price');

        // Sorting dropdown
        this.sortDropdown = page.locator(
            '[data-test="product-sort-container"]'
        );

        // Cart locators
        this.cartIcon = page.locator('.shopping_cart_link');
        this.cartBadge = page.locator('.shopping_cart_badge');

        this.addToCartButtons = page.locator(
            '[data-test^="add-to-cart"]'
        );
    }

    // Get total products
    async getProductCount() {

        return await this.productItems.count();

    }

    // Get all product names
    async getProductNames() {

        return await this.productNames.allTextContents();

    }

    // Sort products
    async sortProducts(option) {

        await this.sortDropdown.selectOption(option);

    }

    // Select a specific product
    async selectProduct(productName) {

        await this.productNames
            .filter({ hasText: productName })
            .click();

    }

    // Add a specific product to cart
    async addProductToCart(productName) {

        const product = this.productItems
            .filter({
                has: this.page.getByText(productName, { exact: true })
            });

        await product.getByRole('button', {
            name: 'Add to cart'
        }).click();

    }

    // Get shopping cart count
    async getCartCount() {

        if (await this.cartBadge.isVisible()) {

            const count = await this.cartBadge.textContent();

            return Number(count);

        }

        return 0;

    }

    // Navigate to cart
    async openCart() {

        await this.cartIcon.click();

    }

}
