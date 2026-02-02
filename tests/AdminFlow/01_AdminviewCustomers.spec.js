const { test, expect } = require("@playwright/test");
const LoginPage = require("../../pages/LoginPage");


test("Admin view Customers", async ({ page }) => {
  test.setTimeout(240000);
  const loginPage = new LoginPage(page);
  await loginPage.navigate();
  await loginPage.login(process.env.ORANGE_USERNAME,process.env.ORANGE_PASSWORD,);
  await expect(page).toHaveURL(/dashboard/);
  await page.getByText("Admin").first().click()
  await expect(page.locator('div[role="table"]')).toBeVisible();
  await page.waitForLoadState('networkidle')
  const user_count = await page.locator('div[role="table"] div[class="oxd-table-body"] div[class="oxd-table-card"]').count()
  expect(user_count).toBeGreaterThan(0)
  console.log(`There are ${user_count} user(s) are available.`)
});
