import { expect, test } from '../../fixtures';

test('lists products on the home page', async ({ homePage }) => {
  await homePage.goto();

  await expect(homePage.productNames.first()).toBeVisible();
});