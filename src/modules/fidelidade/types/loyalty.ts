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

export interface Coupon {
  id: string;
  code: string;
  title: string;
  description: string;
  pointsCost: number;
}
