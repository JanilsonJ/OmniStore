import { keepPreviousData, useInfiniteQuery } from '@tanstack/react-query';
import type { CatalogFilters } from '../catalog/catalogQuery';
import { lojaService } from '../services/lojaService';

export function useProductsQuery(filters: CatalogFilters) {
  return useInfiniteQuery({
    queryKey: ['loja', 'products', filters],
    queryFn: ({ pageParam }) => lojaService.getProductsPage(filters, pageParam),
    initialPageParam: 0,
    // Ao filtrar ou buscar, a grade anterior fica até a nova chegar.
    placeholderData: keepPreviousData,
    getNextPageParam: ({ skip, products, total }) => {
      const next = skip + products.length;
      return products.length > 0 && next < total ? next : undefined;
    },
  });
}
