import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';

test('lists products on the home page', async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.goto();

  await expect(homePage.productNames.first()).toBeVisible();
});