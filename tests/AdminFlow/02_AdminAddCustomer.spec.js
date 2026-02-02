const { test, expect } = require("@playwright/test");
const LoginPage = require("../../pages/LoginPage");


test("Admin Add Customers", async ({ page }) => {
//   test.setTimeout(240000);  
  const loginPage = new LoginPage(page);
  await loginPage.navigate();
  await loginPage.login(process.env.ORANGE_USERNAME,process.env.ORANGE_PASSWORD,);
  await expect(page).toHaveURL(/dashboard/);
  await page.getByText("Admin").first().click()
  await page.waitForLoadState('networkidle')
  await expect(page.locator('button[type="button"]',{hasText:'Add'})).toBeVisible();
  await page.getByRole('button',{name:' Add '}).click()
  await page.locator('.oxd-select-text--arrow').first().click();
  await page.getByText('ESS', { exact: true }).click();
  await page.getByPlaceholder('Type for hints...').fill('abc');
  await page.waitForLoadState('networkidle')
  await page.keyboard.press('ArrowDown'), await page.keyboard.press('Enter');
  await page.locator('.oxd-select-text--arrow').last().click();
  await page.getByText('Enabled', { exact: true }).click();
  await page.locator('input[class="oxd-input oxd-input--active"]').nth(1).fill(process.env.USER_NAME)
  await page.locator('input[type="password"]').first().fill(process.env.CUSTOMER_PASS)
  await page.locator('input[type="password"]').last().fill(process.env.CUSTOMER_PASS)
  await page.getByRole('button',{name:'Save'}).click()
});
