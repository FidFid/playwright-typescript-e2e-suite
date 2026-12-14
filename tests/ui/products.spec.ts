import { expect, test } from '../../fixtures';

test('lists products on the home page', { tag: ['@smoke', '@ui'] }, async ({ homePage }) => {
  await homePage.goto();

  await expect(homePage.productNames.first()).toBeVisible();
});