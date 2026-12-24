import React, { useEffect } from 'react';
import { LojaModuleProps } from '../../shared/types/modules';
import { FlyToCartProvider } from './components/FlyToCart';
import { useCartCountReport } from './hooks/useCartCountReport';
import { useCouponInbox } from './hooks/useCouponInbox';
import { LojaNavigator } from './navigation/LojaNavigator';

export function LojaModule({
  onCartCountChange,
  onFocusModeChange,
  onOpenHome,
  userId,
  coupon,
  onCouponReceived,
  onOpenCoupons,
  request,
  onRequestReceived,
}: LojaModuleProps) {
  useCartCountReport(onCartCountChange);
  useCouponInbox(userId, coupon, onCouponReceived);

  // Cobre a queda do módulo numa tela de foco: o erro desmonta esta árvore.
  useEffect(() => () => onFocusModeChange?.(false), [onFocusModeChange]);

  return (
    <FlyToCartProvider>
      <LojaNavigator
        onFocusModeChange={onFocusModeChange}
        onOpenHome={onOpenHome}
        onOpenCoupons={onOpenCoupons}
        request={request}
        onRequestReceived={onRequestReceived}
      />
    </FlyToCartProvider>
  );
}
