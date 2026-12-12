import { test, expect } from '@playwright/test';

test('lists products on the home page', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByTestId('product-name').first()).toBeVisible();
  await expect(page.getByTestId('product-name')).not.toHaveCount(0);
});