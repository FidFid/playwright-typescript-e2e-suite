import { test as setup, expect } from '@playwright/test';
import { getUser, authFile } from '../config/env';

// Logs in once and saves the browser session.
setup('authenticate', async ({ page }) => {
  await page.goto('/auth/login');
  const { email, password } = getUser();
  await page.getByTestId('email').fill(email);
  await page.getByTestId('password').fill(password);
  await page.getByTestId('login-submit').click();

  await expect(page).toHaveURL(/\/account/);

  await page.context().storageState({ path: authFile });
});