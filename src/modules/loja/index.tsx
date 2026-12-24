import React, { useEffect } from 'react';
import { LojaModuleProps } from '../../shared/types/modules';
import { FlyToCartProvider } from './components/FlyToCart';
import { LojaNavigator } from './navigation/LojaNavigator';
import { selectCartCount, useCartStore } from './store/useCartStore';

export function LojaModule({
  onCartCountChange,
  onFocusModeChange,
  onOpenHome,
}: LojaModuleProps) {
  const totalCount = useCartStore(selectCartCount);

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
      />
    </FlyToCartProvider>
  );
}
