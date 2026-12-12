import { test as base } from '@playwright/test';
import { ApiClient } from '../api/ApiClient';
import { env } from '../config/env';
import { HomePage } from '../pages/HomePage';

type Fixtures = {
  api: ApiClient;
  homePage: HomePage;
};

export const test = base.extend<Fixtures>({
  api: async ({ playwright }, use) => {
    const context = await playwright.request.newContext({
      baseURL: env.apiUrl,
      extraHTTPHeaders: { Accept: 'application/json' },
    });
    await use(new ApiClient(context));
    await context.dispose();
  },
  homePage: async ({ page }, use) => use(new HomePage(page)),
});

export { expect } from '@playwright/test';
