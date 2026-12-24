import { apiRequest } from '../../../shared/utils/api';
import {
  CatalogFilters,
  needsFullList,
  productsPath,
  refineProducts,
} from '../catalog/catalogQuery';
import { Product, ProductsResponse, ProductSuggestion } from '../types/product';

const SUGGESTION_COUNT = 5;
const DEAL_COUNT = 10;

export const lojaService = {
  async getProductsPage(
    filters: CatalogFilters,
    skip: number,
  ): Promise<ProductsResponse> {
    const response = await apiRequest<ProductsResponse>(
      productsPath(filters, skip),
    );
    if (!needsFullList(filters)) return response;

    // Lista inteira: vira uma página só, já refinada.
    const products = refineProducts(response.products, filters);
    return {
      products,
      total: products.length,
      skip: 0,
      limit: products.length,
    };
  },

  async getDeals(): Promise<Product[]> {
    const { products } = await apiRequest<ProductsResponse>(
      `/products?limit=${DEAL_COUNT}&sortBy=discountPercentage&order=desc`,
    );
    return products;
  },

  getProduct(id: number): Promise<Product> {
    return apiRequest<Product>(`/products/${id}`);
  },

  async getSuggestions(term: string): Promise<ProductSuggestion[]> {
    const { products } = await apiRequest<{ products: ProductSuggestion[] }>(
      `/products/search?q=${encodeURIComponent(term)}` +
        `&limit=${SUGGESTION_COUNT}&select=title,category`,
    );
    return products;
  },
};
