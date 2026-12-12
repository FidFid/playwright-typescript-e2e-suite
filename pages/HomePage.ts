import type { Locator, Page } from '@playwright/test';

export class HomePage {
  readonly productNames: Locator;

  constructor(private readonly page: Page) {
    this.productNames = page.getByTestId('product-name');
  }

  async goto() {
    await this.page.goto('/');
  }
}