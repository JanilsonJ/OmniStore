import { useQuery } from '@tanstack/react-query';
import { lojaService } from '../services/lojaService';

export function useProductsQuery(searchQuery: string) {
  return useQuery({
    queryKey: ['loja', 'products', searchQuery],
    queryFn: () => lojaService.getProducts(searchQuery),
  });
}
