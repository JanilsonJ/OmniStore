import React, { useEffect } from 'react';
import { LojaModuleProps } from '../../shared/types/modules';
import { FlyToCartProvider } from './components/FlyToCart';
import { useCouponInbox } from './hooks/useCouponInbox';
import { LojaNavigator } from './navigation/LojaNavigator';
import { selectCartCount, useCartStore } from './store/useCartStore';

export function LojaModule({
  onCartCountChange,
  onFocusModeChange,
  onOpenHome,
  userId,
  coupon,
  onCouponReceived,
  onOpenCoupons,
}: LojaModuleProps) {
  const totalCount = useCartStore(selectCartCount);
  useCouponInbox(userId, coupon, onCouponReceived);

  useEffect(() => {
    onCartCountChange?.(totalCount);
  }, [totalCount, onCartCountChange]);

  // Cobre a queda do módulo numa tela de foco: o erro desmonta esta árvore.
  useEffect(() => () => onFocusModeChange?.(false), [onFocusModeChange]);

  return (
    <FlyToCartProvider>
      <LojaNavigator
        onFocusModeChange={onFocusModeChange}
        onOpenHome={onOpenHome}
        onOpenCoupons={onOpenCoupons}
      />
    </FlyToCartProvider>
  );
}
