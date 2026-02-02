const { test, expect } = require("@playwright/test");
const LoginPage = require("../../pages/LoginPage");


test("Admin Delete Customers", async ({ page }) => {
//   test.setTimeout(240000);  
  const loginPage = new LoginPage(page);
  await loginPage.navigate();
  await loginPage.login(process.env.ORANGE_USERNAME,process.env.ORANGE_PASSWORD,);
  await expect(page).toHaveURL(/dashboard/);
  await page.getByText("Admin").first().click()
  await page.waitForLoadState('networkidle')
  await page.locator('.oxd-select-text--after').first().click();
  await page.getByText('ESS', { exact: true }).first().click();
  await page.locator('.oxd-select-text--arrow').last().click();
  await page.getByText('Enabled', { exact: true }).first().click();
  await page.getByRole('button',{name:' Search '}).click()
  await page.waitForTimeout(1500)
  const user_count = await page.locator('div[role="table"] div[class="oxd-table-body"] div[class="oxd-table-card"]').count()
  expect(user_count).toBeGreaterThan(0)
  console.log(`There are ${user_count} user(s) are available.`);
  await page.locator('div[role="table"] div[class="oxd-table-body"] div[class="oxd-table-card"]').locator('div[class="oxd-table-cell-actions"] button[type="button"]').first().click()
  await page.getByRole('button',{name:' Yes, Delete '}).click()
});
