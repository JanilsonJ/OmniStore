import type { Coupon } from '../types/loyalty';

/** Cada R$ 1,00 gasto gera 10 pontos. */
export const pointsFor = (total: number) => Math.round(total * 10);

export const availablePoints = (earned: number, spent: number) =>
  Math.max(0, earned - spent);

/** "115.108". Feito à mão, como o `formatMoney`, para não depender de `Intl`. */
export const formatPoints = (points: number) =>
  String(points).replace(/\B(?=(\d{3})+$)/g, '.');

/** O que o saldo permite fazer agora, sem revelar o código dos cupons. */
export function balanceMessage(
  balance: number,
  coupons: readonly Coupon[],
  redeemedIds: readonly string[],
): string | undefined {
  if (coupons.length === 0) return undefined;

  const open = coupons.filter(coupon => !redeemedIds.includes(coupon.id));
  if (open.length === 0) return 'Você já resgatou todos os cupons';

  const all = open.reduce((sum, coupon) => sum + coupon.pointsCost, 0);
  if (balance >= all) {
    return open.length === 1
      ? 'Você já pode resgatar o último cupom'
      : `Você já pode resgatar os ${open.length} cupons`;
  }

  const cheapest = open.reduce((a, b) => (b.pointsCost < a.pointsCost ? b : a));
  return balance >= cheapest.pointsCost
    ? 'Você já tem pontos para um cupom'
    : `Faltam ${formatPoints(cheapest.pointsCost - balance)} pts para ${
        cheapest.title
      }`;
}
