import React from 'react';
import { IconButton } from '@omnistore/ui';
import { useCartStore } from '../store/useCartStore';

/** Atalho do carrinho no AppBar, com o número de itens. */
export function CartButton({ onPress }: { onPress: () => void }) {
  const count = useCartStore(state =>
    state.items.reduce((acc, item) => acc + item.quantity, 0),
  );
  const items = count === 1 ? '1 item' : `${count} itens`;

  return (
    <IconButton
      icon="cart"
      accessibilityLabel={`Carrinho, ${items}`}
      onPress={onPress}
      badge={count}
    />
  );
}
