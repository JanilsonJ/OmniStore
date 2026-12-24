import { useCallback, useState } from 'react';
import type { CartCoupon } from '../../shared/types/coupon';

/**
 * A mediação do cupom: a Fidelidade e a Loja não se importam, então o host
 * guarda o recado até o destino avisar que recebeu. Precisa ser estado porque a
 * aba de destino pode ainda não estar montada, ou o remote ainda baixando.
 * O host não interpreta o cupom; quem valida é a Loja.
 */
export function useCouponHandoff() {
  const [coupon, setCoupon] = useState<CartCoupon>();
  const [showCoupons, setShowCoupons] = useState(false);

  return {
    coupon,
    sendCoupon: setCoupon,
    onCouponReceived: useCallback(() => setCoupon(undefined), []),
    showCoupons,
    requestCoupons: useCallback(() => setShowCoupons(true), []),
    onCouponsShown: useCallback(() => setShowCoupons(false), []),
  };
}
