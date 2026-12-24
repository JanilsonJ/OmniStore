import React from 'react';
import { View } from 'react-native';
import { IconButton, IconButtonProps } from '@omnistore/ui';
import { selectCartCount, useCartStore } from '../store/useCartStore';
import { useCartTarget } from './FlyToCart';

type Props = {
  onPress: () => void;
  variant?: IconButtonProps['variant'];
};

/** Atalho do carrinho, com o número de itens. É o destino das miniaturas. */
export function CartButton({ onPress, variant }: Props) {
  const count = useCartStore(selectCartCount);
  const items = count === 1 ? '1 item' : `${count} itens`;
  const { view, arrivals } = useCartTarget();

  return (
    <View ref={view} collapsable={false}>
      <IconButton
        icon="cart"
        variant={variant}
        accessibilityLabel={`Carrinho, ${items}`}
        onPress={onPress}
        badge={count}
        badgePulse={arrivals}
      />
    </View>
  );
}
