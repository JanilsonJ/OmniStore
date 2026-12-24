import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { zustandStorage } from '../../../shared/utils/storage';
import { availablePoints } from '../rules/points';
import { Coupon } from '../types/loyalty';

export type LoyaltyAccount = {
  redeemedIds: string[];
  spentPoints: number;
};

const EMPTY_ACCOUNT: LoyaltyAccount = { redeemedIds: [], spentPoints: 0 };

interface LoyaltyState {
  /** Por conta: sair e entrar com outra não herda resgates nem gastos. */
  accounts: Record<number, LoyaltyAccount>;
  /** `false` se já resgatado ou se o custo passa do saldo. */
  redeemCoupon: (
    userId: number,
    coupon: Coupon,
    earnedPoints: number,
  ) => boolean;
}

export const useLoyaltyStore = create<LoyaltyState>()(
  persist(
    (set, get) => ({
      accounts: {},

      redeemCoupon: (userId, coupon, earnedPoints) => {
        const account = get().accounts[userId] ?? EMPTY_ACCOUNT;
        const balance = availablePoints(earnedPoints, account.spentPoints);
        if (
          account.redeemedIds.includes(coupon.id) ||
          coupon.pointsCost > balance
        ) {
          return false;
        }

        set(state => ({
          accounts: {
            ...state.accounts,
            [userId]: {
              redeemedIds: [...account.redeemedIds, coupon.id],
              spentPoints: account.spentPoints + coupon.pointsCost,
            },
          },
        }));
        return true;
      },
    }),
    {
      name: 'fidelidade-storage',
      storage: createJSONStorage(() => zustandStorage),
      version: 1,
      // A versão 0 não dizia de quem eram os resgates: não dá para atribuí-los.
      migrate: () => ({ accounts: {} }),
    },
  ),
);

export const useLoyaltyAccount = (userId: number) =>
  useLoyaltyStore(state => state.accounts[userId] ?? EMPTY_ACCOUNT);
