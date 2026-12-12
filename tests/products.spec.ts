import { test, expect } from '@playwright/test';
import { ProductsPage } from '../pages/products.page';
test.beforeEach(async ({ page }) => {
await page.goto('https://automationexercise.com/products')
});


test('Verify products page', async({page}) => {
await page.getByRole('button', {name: 'Consent'}).click();
await expect(page.getByText('All Products')).toBeVisible();
await expect(page.locator('.product-image-wrapper').first()).toBeVisible();
});



test('Check Blue Top in Products', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    await page.getByRole('button', { name: 'Consent' }).click();
    await productsPage.searchProduct('Blue Top');
    await expect(productsPage.searchedProductsHeading).toBeVisible();
    await expect(page.locator('.product-image-wrapper').first().locator('.productinfo p')).toHaveText('Blue Top');
});


test('Add Blue Top to cart', async ({ page }) => {
await page.getByRole('button', {name: 'Consent'}).click();
await page.getByPlaceholder('Search Product').fill('Blue Top');
await page.locator('#submit_search').click();
await page.locator('[data-product-id="1"]').first().click();
await expect(page.getByText('Your product has been added to cart.')).toBeVisible();
await page.getByRole('link',{name: 'View Cart'}).click();
await expect(page.getByRole('link', { name: 'Blue Top' })).toBeVisible();
await expect(page.locator('.cart_quantity button')).toHaveText('1');
await expect(page.locator('.cart_price p')).toHaveText('Rs. 500');
});


test('Search products containing Blue', async ({ page }) => {
const productsPage = new ProductsPage(page);
await page.getByRole('button', {name: 'Consent'}).click();
await productsPage.searchProduct('Blue')
await expect(productsPage.productNames.first()).toBeVisible();
const productNames = await productsPage.getProductNames();
for (const product of productNames) {
expect(product.toLowerCase()).toContain('blue');
}
});


const productsToSearch = [
    'Blue Top',
    'Men Tshirt',
    'Sleeveless Dress'
];

for (const product of productsToSearch) {
    test(`Search for ${product}`, async ({ page }) => {
        const productsPage = new ProductsPage(page);

        await page.getByRole('button', { name: 'Consent' }).click();
        await productsPage.searchProduct(product);

        await expect(productsPage.searchedProductsHeading).toBeVisible();
        await expect(productsPage.productNames.first()).toHaveText(product);
    });
}