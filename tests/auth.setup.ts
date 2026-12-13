import { test as setup, expect } from '../fixtures';
import { getUser, authFile } from '../config/env';

// Logs in once and saves the browser session.
setup('authenticate', async ({ page, loginPage }) => {
  const { email, password } = getUser();

  await loginPage.goto();
  await loginPage.login(email, password);

  await expect(page).toHaveURL('/account');
  await expect(page.getByTestId('page-title')).toContainText('My account');

  await page.context().storageState({ path: authFile });
});