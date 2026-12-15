import { apiRequest } from '../../../shared/utils/api';
import { ProductsResponse } from '../types/product';

export const lojaService = {
  async getProducts(searchQuery?: string): Promise<ProductsResponse> {
    if (searchQuery && searchQuery.trim().length > 0) {
      return apiRequest<ProductsResponse>(
        `/products/search?q=${encodeURIComponent(searchQuery.trim())}`,
      );
    }

    return apiRequest<ProductsResponse>('/products?limit=20');
  },
};
