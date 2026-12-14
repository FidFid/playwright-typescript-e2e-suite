import type { Paginated, Product } from '../../api/ApiClient';
import { expect, test } from '../../fixtures';

test('lists products with pagination metadata', { tag: ['@smoke', '@api'] }, async ({ api }) => {
    const response = await api.getProducts();
    expect(response.status()).toBe(200);

    const body = (await response.json()) as Paginated<Product>;
    expect(body.current_page).toBe(1);
    expect(body.per_page).toBeGreaterThan(0);
    expect(body.total).toBeGreaterThanOrEqual(body.data.length);
    expect(body.data.length).toBeLessThanOrEqual(body.per_page);
    expect(body.data).toHaveLength(body.per_page);

    for (const product of body.data) {
      expect(product.id).toBeDefined();
      expect(product.name.length).toBeGreaterThan(0);
      expect(product.price).toBeGreaterThan(0)
    }
});