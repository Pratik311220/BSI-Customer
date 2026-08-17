// tests/auth.setup.ts
import { test as setup } from '../../fixtures/basefixture'; // wherever your fixtures (loginPage) live
import path from 'path';

const authFile = path.join(__dirname, '../.auth/user.json');

setup('authenticate', async ({ page, loginPage }) => {
  await loginPage.navigateTo('');
  await loginPage.login();

  // Optionally wait for something that confirms login succeeded
  await page.getByText('Willkommen Pratik Kakade!').waitFor({ state: 'visible' });
  await page.context().storageState({ path: authFile });
});