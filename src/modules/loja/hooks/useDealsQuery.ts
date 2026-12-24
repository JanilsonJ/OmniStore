import { useQuery } from '@tanstack/react-query';
import { lojaService } from '../services/lojaService';

export const DEALS_QUERY_KEY = ['loja', 'deals'];

export function useDealsQuery() {
  return useQuery({
    queryKey: DEALS_QUERY_KEY,
    queryFn: lojaService.getDeals,
  });
}
