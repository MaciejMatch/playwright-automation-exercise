import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
test.beforeEach(async ({ page }) => {
await page.goto('https://automationexercise.com/');
});


test('should display home page', async({page}) => {
await page.getByRole('button', {name:'Consent'}).click();
await expect(page.getByRole('link', { name: 'Signup / Login'})).toBeVisible();
});


test('should navigate to login page', async({page}) => {
await page.getByRole('button', {name:'Consent'}).click();
await page.getByRole('link', {name: 'Signup / Login'}).click();
await expect(page.getByRole('heading', {name: 'Login to your account'})).toBeVisible();
await expect(page).toHaveURL('https://automationexercise.com/login');
});

test('Login failed', async({page}) =>{
const loginPage = new LoginPage(page);
await page.getByRole('button', {name:'Consent'}).click();
await page.getByRole('link', {name: 'Signup / Login'}).click();
await loginPage.login('nieistnieje123@example.com', 'wrongpassword123');
await expect(loginPage.errorMessage).toBeVisible();
await expect(page.getByRole('link', { name: 'Logout' })).not.toBeVisible();
});




