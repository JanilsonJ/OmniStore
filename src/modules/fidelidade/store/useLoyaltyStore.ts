import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { zustandStorage } from '../../../shared/utils/storage';
import { Coupon } from '../types/loyalty';

interface LoyaltyState {
  redeemedCoupons: Coupon[];
  spentPoints: number;
  redeemCoupon: (coupon: Coupon) => void;
  resetLoyalty: () => void;
}

export const useLoyaltyStore = create<LoyaltyState>()(
  persist(
    (set, get) => ({
      redeemedCoupons: [],
      spentPoints: 0,

      redeemCoupon: (coupon) => {
        const alreadyRedeemed = get().redeemedCoupons.some(
          (item) => item.id === coupon.id,
        );
        if (alreadyRedeemed) return;

        set((state) => ({
          redeemedCoupons: [...state.redeemedCoupons, coupon],
          spentPoints: state.spentPoints + coupon.pointsCost,
        }));
      },

      resetLoyalty: () => set({ redeemedCoupons: [], spentPoints: 0 }),
    }),
    {
      name: 'fidelidade-storage',
      storage: createJSONStorage(() => zustandStorage),
    },
  ),
);
