import { availablePoints } from '../rules/points';
import { useLoyaltyAccount } from '../store/useLoyaltyStore';
import { useUserPointsQuery } from './useLoyaltyQuery';

/** Saldo da conta: o histórico (servidor) menos os resgates (aparelho). */
export function useLoyaltyBalance(userId: number) {
  const query = useUserPointsQuery(userId);
  const { redeemedIds, spentPoints } = useLoyaltyAccount(userId);
  const earned = query.data?.earnedPoints ?? 0;

  return {
    query,
    earned,
    spent: spentPoints,
    available: availablePoints(earned, spentPoints),
    redeemedIds,
  };
}
