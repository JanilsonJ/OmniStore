import type { CartCoupon } from '../../../shared/types/coupon';
import type { Coupon } from '../types/loyalty';

/**
 * Só o que sai deste remote. Campo a campo, porque a Loja recusa o que não
 * conhece: título e custo não podem ir junto.
 */
export function toCartCoupon({
  code,
  discount,
  minSubtotal,
  categories,
}: Coupon): CartCoupon {
  return {
    code,
    discount,
    ...(minSubtotal !== undefined && { minSubtotal }),
    ...(categories && { categories }),
  };
}
