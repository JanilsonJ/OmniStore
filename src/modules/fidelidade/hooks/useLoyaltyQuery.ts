import { useQuery } from '@tanstack/react-query';
import { pointsFor } from '../rules/points';
import { fidelidadeService } from '../services/fidelidadeService';

export function useUserPointsQuery(userId: number) {
  return useQuery({
    queryKey: ['fidelidade', 'history', userId],
    queryFn: () => fidelidadeService.getUserCartsHistory(userId),
    select: data => ({
      carts: data.carts,
      earnedPoints: data.carts.reduce(
        (total, cart) => total + pointsFor(cart.discountedTotal),
        0,
      ),
    }),
  });
}

export function useCouponsQuery() {
  return useQuery({
    queryKey: ['fidelidade', 'coupons'],
    queryFn: fidelidadeService.getAvailableCoupons,
  });
}
