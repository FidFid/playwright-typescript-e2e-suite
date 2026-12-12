import type { APIRequestContext, APIResponse } from '@playwright/test';

export interface Product {
  id: string;
  name: string;
  price: number;
  in_stock?: boolean;
}

export interface Paginated<T> {
  current_page: number;
  data: T[];
  total: number;
  per_page: number;
}

/** Thin typed wrapper around the Toolshop REST API. Returns raw responses so tests can assert on status codes. */
export class ApiClient {
  constructor(private readonly request: APIRequestContext) {}

  getProducts(params?: Record<string, string | number>): Promise<APIResponse> {
    return this.request.get('/products', { params });
  }
}
