import { getUser, authFile } from '../../config/env';
import { expect, test } from '../../fixtures';

test.describe('Login', () => {
  test('signs in with valid credentials', { tag: ['@smoke', '@ui'] }, async ({ page, loginPage }) => {
    const { email, password } = getUser();

    await loginPage.goto();
    await loginPage.login(email, password);

    await expect(page).toHaveURL('/account');
    await expect(page.getByTestId('page-title')).toContainText('My account');
  });

  test('shows an error for an incorrect password', { tag: ['@ui'] }, async ({ page, loginPage }) => {
    const { email, password } = getUser();
    
    await loginPage.goto();
    await loginPage.login(email, 'not-the-password');

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(page).toHaveURL('/auth/login');
  });

  test.describe('with a saved session', () => {
    test.use({ storageState: authFile });
    test('opens the account page without logging in again', { tag: ['@ui'] }, async ({ page }) => {
      await page.goto('/account');

      await expect(page).toHaveURL('/account');
      await expect(page.getByTestId('page-title')).toContainText('My account');
    });
  });
});
