const { test, expect } = require("@playwright/test");
const LoginPage = require("../../pages/LoginPage");

test.setTimeout("240000");
test("Log-out the admin", async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.navigate();
  await loginPage.login(
    process.env.ORANGE_USERNAME,
    process.env.ORANGE_PASSWORD,
  );
  await expect(page).toHaveURL(/dashboard/);
  await page.locator('span[class="oxd-userdropdown-tab"]').click();
  await page.getByRole('menuitem', { name: 'Logout' }).click();
  await expect(page).toHaveURL(/login/);
});
