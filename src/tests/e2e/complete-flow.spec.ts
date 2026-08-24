import { test } from '../../fixtures/basefixture';
import { expect } from '@playwright/test';
import searchData from '../../testdata/searchData.json';


test.describe('Complete E2E Flow (FAIT)', () => {
  const environmentName = (process.env.TEST_ENV || 'fait').trim().toLowerCase();
  const userName = process.env[`USER_NAME_${environmentName}`] || process.env[`USER_NAME_${environmentName.toUpperCase()}`] || process.env.USER_NAME_FAIT || '';
  const password = process.env[`PASSWORD_${environmentName}`] || process.env[`PASSWORD_${environmentName.toUpperCase()}`] || process.env.PASSWORD_FAIT || '';

  test('Login -> Home -> Search flow', async ({ loginPage, homePage, searchPage, page }) => {
    //await loginPage.navigateTo('');
    await homePage.navigateToDashboard();
    //await loginPage.login(userName, password);
    //await loginPage.login();
    await expect(page).toHaveURL(/\/bsicrm\/?/);
    await homePage.verifyWelcomeMessage();
    await searchPage.globalSearchClick();
    await searchPage.verifySearchResults();
    await searchPage.verifyMainFolders(searchData.mainFolders);
  });
});
