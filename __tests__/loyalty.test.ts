import { useLoyaltyStore } from '../src/modules/fidelidade/store/useLoyaltyStore';
import { Coupon } from '../src/modules/fidelidade/types/loyalty';

const coupon = (id: string, pointsCost: number) =>
  ({ id, pointsCost } as Coupon);

const redeem = (userId: number, item: Coupon, earned: number) =>
  useLoyaltyStore.getState().redeemCoupon(userId, item, earned);

test('o resgate nunca passa do saldo, nem se repete', () => {
  expect(redeem(1, coupon('a', 600), 1000)).toBe(true);
  expect(redeem(1, coupon('a', 600), 5000)).toBe(false);
  // Sobraram 400.
  expect(redeem(1, coupon('b', 401), 1000)).toBe(false);
  expect(redeem(1, coupon('b', 400), 1000)).toBe(true);

  expect(useLoyaltyStore.getState().accounts[1]).toEqual({
    redeemedIds: ['a', 'b'],
    spentPoints: 1000,
  });
});

test('outra conta começa sem resgates nem gastos', () => {
  expect(redeem(2, coupon('a', 600), 600)).toBe(true);
  expect(useLoyaltyStore.getState().accounts[2].spentPoints).toBe(600);
});
