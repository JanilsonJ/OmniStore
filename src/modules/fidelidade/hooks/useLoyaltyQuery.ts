import { useQuery } from '@tanstack/react-query';
import { fidelidadeService } from '../services/fidelidadeService';

export function useUserPointsQuery(userId: number) {
  return useQuery({
    queryKey: ['fidelidade', 'history', userId],
    queryFn: () => fidelidadeService.getUserCartsHistory(userId),
    select: (data) => {
      // Regra de negócio isolada: cada R$ 1,00 gasto gera 10 pontos
      const earnedPoints = data.carts.reduce(
        (acc, cart) => acc + Math.round(cart.discountedTotal * 10),
        0,
      );

      return {
        carts: data.carts,
        earnedPoints,
      };
    },
  });
}

export function useCouponsQuery() {
  return useQuery({
    queryKey: ['fidelidade', 'coupons'],
    queryFn: fidelidadeService.getAvailableCoupons,
  });
}
