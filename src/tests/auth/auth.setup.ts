// tests/auth/auth.setup.ts
// import { test as setup } from '../../fixtures/basefixture';
// import path from 'path';
// import fs from 'fs';

// const authFile = path.join(process.cwd(), '.auth', 'user.json');
// const sessionStorageFile = path.join(process.cwd(), '.auth', 'sessionStorage.json');

// setup('authenticate', async ({ page, loginPage }) => {
//   await loginPage.navigateTo('');
//   await loginPage.login();
//   await page.getByText('Willkommen Pratik Kakade!').waitFor({ state: 'visible' });

//   fs.mkdirSync(path.dirname(authFile), { recursive: true });
//   await page.context().storageState({ path: authFile });

//   // Capture sessionStorage separately (not covered by storageState)
//   const sessionStorage = await page.evaluate(() => JSON.stringify(window.sessionStorage));
//   fs.writeFileSync(sessionStorageFile, sessionStorage);
// });

import { test as setup } from '../../fixtures/basefixture';
import path from 'path';
import fs from 'fs';

const authFile = path.join(process.cwd(), '.auth', 'user.json');
const sessionStorageFile = path.join(process.cwd(), '.auth', 'sessionStorage.json');

setup.describe('Authentication Setup', () => {
  setup('authenticate', async ({ page, loginPage }) => {
    await setup.step('Navigate to login page', async () => {
      await loginPage.navigateTo('');
    });

    await setup.step('Perform login', async () => {
      await loginPage.login();
    });

    await setup.step('Verify login success', async () => {
      await page.getByText('Willkommen Pratik Kakade!').waitFor({ state: 'visible' });
    });

    await setup.step('Save storage state', async () => {
      fs.mkdirSync(path.dirname(authFile), { recursive: true });
      await page.context().storageState({ path: authFile });

      const sessionStorage = await page.evaluate(() => JSON.stringify(window.sessionStorage));
      fs.writeFileSync(sessionStorageFile, sessionStorage);
    });
  });
});