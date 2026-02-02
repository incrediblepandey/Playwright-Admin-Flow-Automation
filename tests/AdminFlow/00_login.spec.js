const { test, expect } = require('@playwright/test');
const LoginPage = require('../../pages/LoginPage');

test.describe('Login Functionality', () => {
test.setTimeout('240000')
  test('Login with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigate();
    await loginPage.login(process.env.ORANGE_USERNAME, process.env.ORANGE_PASSWORD);

    // Assertion: user should land on dashboard
    await expect(page).toHaveURL(/dashboard/);
  });

  test('Login with invalid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigate();
    await loginPage.login('wrongUser', 'wrongPassword');

    // Assertion: error message should be visible
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toHaveText('Invalid credentials');
  });

});
