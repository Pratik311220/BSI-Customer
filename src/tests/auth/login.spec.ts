import { test } from '../../fixtures/basefixture';
import { expect } from '@playwright/test';

test.describe('Authentication Flow', () => {

  // This suite tests login itself, so it must NOT reuse the shared authenticated session
  test.use({ storageState: { cookies: [], origins: [] } });

  test.beforeEach(async ({ loginPage }) => {
    //page.goto(process.env.DASHBOARD_URL!)
    await loginPage.navigateTo('');

  });

  test('Should successfully log in with valid credentials', async ({ loginPage, page }) => {
    await loginPage.login();
    await expect(page).toHaveTitle('BSI Customer Suite');
  });

  test('Should not log in with invalid credentials', async ({ loginPage, page }) => {
    await loginPage.invalidLogin();
    await page.waitForTimeout(1000);
    await expect(page).not.toHaveURL(/\/bsicrm-dashoard\/?/);
    await expect(page.locator('//button[text()="Anmeldung fehlgeschlagen"]')).toBeVisible();
  });

});