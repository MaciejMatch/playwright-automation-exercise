import { Page, Locator } from '@playwright/test';

export class ProductsPage {
    page: Page;
    private readonly searchInput: Locator;
    private readonly searchButton: Locator;
    readonly searchedProductsHeading: Locator;
    readonly productNames: Locator;

    constructor(page: Page) {
        this.page = page;
        this.searchInput = page.getByPlaceholder('Search Product');
        this.searchButton = page.locator('#submit_search');
        this.searchedProductsHeading = page.getByText('Searched Products');
        this.productNames = page.locator('.product-image-wrapper .productinfo p')
    }

    async searchProduct(productName: string) {
    await this.searchInput.fill(productName);
    await this.searchButton.click();
    }

    async getProductNames(): Promise<string[]> {
    return await this.productNames.allTextContents();
}
}