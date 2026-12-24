import React, { useEffect } from 'react';
import { LojaModuleProps } from '../../shared/types/modules';
import { runWorkletProbe } from './dev/workletProbe';
import { LojaNavigator } from './navigation/LojaNavigator';
import { useCartStore } from './store/useCartStore';

export function LojaModule({
  onCartCountChange,
  onFocusModeChange,
}: LojaModuleProps) {
  const totalCount = useCartStore(state =>
    state.items.reduce((acc, item) => acc + item.quantity, 0),
  );

  useEffect(() => {
    onCartCountChange?.(totalCount);
  }, [totalCount, onCartCountChange]);

  useEffect(runWorkletProbe, []);

  // Cobre a queda do módulo numa tela de foco: o erro desmonta esta árvore.
  useEffect(() => () => onFocusModeChange?.(false), [onFocusModeChange]);

  return <LojaNavigator onFocusModeChange={onFocusModeChange} />;
}
