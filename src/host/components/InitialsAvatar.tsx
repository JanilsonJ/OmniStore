import React from 'react';
import { StyleSheet, View } from 'react-native';
import { radius, space, Text, useTheme } from '@omnistore/ui';
import type { User } from '../../shared/types/auth';

/** Círculo com as iniciais; `size` é o diâmetro mínimo. */
export function InitialsAvatar({ user, size }: { user: User; size: number }) {
  const { colors } = useTheme();
  const initials = `${user.firstName.charAt(0)}${user.lastName.charAt(0)}`;

  // As iniciais repetem o nome: ficam fora do leitor de tela.
  return (
    <View
      style={[styles.avatar, { minWidth: size, backgroundColor: colors.sun }]}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      <Text variant="title3" color="onSun">
        {initials.toUpperCase()}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  // Mínimo, não fixo: com fonte grande o círculo cresce com as iniciais.
  avatar: {
    aspectRatio: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: space[2],
    borderRadius: radius.full,
  },
});
