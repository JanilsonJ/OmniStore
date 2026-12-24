import type { CartCoupon } from '../../../shared/types/coupon';

export interface UserCartHistory {
  id: number;
  total: number;
  discountedTotal: number;
  totalProducts: number;
  totalQuantity: number;
}

export interface UserCartsResponse {
  carts: UserCartHistory[];
  total: number;
}

/** O cupom da Fidelidade: as regras que a Loja recebe mais a vitrine daqui. */
export interface Coupon extends CartCoupon {
  id: string;
  title: string;
  description: string;
  pointsCost: number;
}
