import React from 'react';
import { StyleSheet, View } from 'react-native';
import { IconButton, space, Text } from '@omnistore/ui';
import type { User } from '../../shared/types/auth';
import { InitialsAvatar } from './InitialsAvatar';

function greeting(hour: number): string {
  if (hour >= 5 && hour < 12) return 'Bom dia';
  if (hour >= 12 && hour < 18) return 'Boa tarde';
  return 'Boa noite';
}

type Props = {
  user: User;
  cartCount: number;
  onOpenCart: () => void;
};

/** Saudação e atalho do carrinho no topo do Início. */
export function HomeHeader({ user, cartCount, onOpenCart }: Props) {
  const items = cartCount === 1 ? '1 item' : `${cartCount} itens`;

  return (
    <View style={styles.row}>
      <InitialsAvatar user={user} size={space[12]} />
      <View accessible accessibilityRole="header" style={styles.texts}>
        <Text variant="caption" color="textMuted">
          {greeting(new Date().getHours())},
        </Text>
        <Text variant="title3" numberOfLines={1}>
          {user.firstName}
        </Text>
      </View>
      <IconButton
        icon="cart"
        variant="floating"
        accessibilityLabel={`Carrinho, ${items}`}
        onPress={onOpenCart}
        badge={cartCount}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: space[3] },
  texts: { flex: 1 },
});
