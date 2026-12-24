import { skipToken, useQuery, useQueryClient } from '@tanstack/react-query';
import { lojaService } from '../services/lojaService';
import type { Product } from '../types/product';
import { DEALS_QUERY_KEY } from './useDealsQuery';

/**
 * O produto de um atalho, que traz só o id. Se veio da fileira de ofertas, já
 * está no cache e a página abre sem espera.
 */
export function useProductQuery(productId: number | undefined) {
  const client = useQueryClient();

  return useQuery({
    queryKey: ['loja', 'product', productId],
    queryFn:
      productId === undefined
        ? skipToken
        : () => lojaService.getProduct(productId),
    initialData: () =>
      client
        .getQueryData<Product[]>(DEALS_QUERY_KEY)
        ?.find(product => product.id === productId),
  });
}
