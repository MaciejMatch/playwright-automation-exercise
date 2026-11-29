import { Page, Locator } from '@playwright/test';

export class ProductsPage {
    page: Page;
    searchInput: Locator;
    searchButton: Locator;
    searchedProductsHeading: Locator;

    constructor(page: Page) {
        this.page = page;
        this.searchInput = page.getByPlaceholder('Search Product');
        this.searchButton = page.locator('#submit_search');
        this.searchedProductsHeading = page.getByText('Searched Products');
    }

    async searchProduct(productName: string) {
    await this.searchInput.fill(productName);
    await this.searchButton.click();
    }


}