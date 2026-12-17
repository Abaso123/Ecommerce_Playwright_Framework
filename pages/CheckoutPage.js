
export class CheckoutPage {

    constructor(page) {

        this.page = page;

        // Customer information
        this.firstName = page.locator('#first-name');
        this.lastName = page.locator('#last-name');
        this.postalCode = page.locator('#postal-code');

        this.continueButton = page.locator('#continue');

        // Overview
        this.summaryTitle = page.locator('.title');
        this.summaryItems = page.locator('.cart_item');
        this.itemTotal = page.locator('.summary_subtotal_label');
        this.tax = page.locator('.summary_tax_label');
        this.total = page.locator('.summary_total_label');

        this.finishButton = page.locator('#finish');

        // Confirmation
        this.confirmationMessage = page.locator('.complete-header');
        this.backHomeButton = page.locator('#back-to-products');

    }

    async enterCustomerInformation(first, last, postal) {

        await this.firstName.fill(first);
        await this.lastName.fill(last);
        await this.postalCode.fill(postal);

    }

    async continueToOverview() {
        await this.continueButton.click();
    }

    async getOrderItemCount() {
        return await this.summaryItems.count();
    }

    async finishOrder() {
        await this.finishButton.click();
    }

    async backToHome() {
        await this.backHomeButton.click();
    }

}
