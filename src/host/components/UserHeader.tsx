import React from 'react';
import { StyleSheet, View } from 'react-native';
import { radius, space, Text, useTheme } from '@omnistore/ui';
import type { User } from '../../shared/types/auth';

/** Iniciais, nome e usuário de quem está na conta. */
export function UserHeader({ user }: { user: User }) {
  const { colors } = useTheme();
  const initials = `${user.firstName.charAt(0)}${user.lastName.charAt(0)}`;

  return (
    <View accessible style={styles.row}>
      {/* As iniciais repetem o nome: ficam fora do leitor de tela. */}
      <View
        style={[styles.avatar, { backgroundColor: colors.sun }]}
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
      >
        <Text variant="title3" color="onSun">
          {initials.toUpperCase()}
        </Text>
      </View>
      <View style={styles.texts}>
        <Text variant="title3">
          {user.firstName} {user.lastName}
        </Text>
        <Text variant="caption" color="textMuted">
          @{user.username} · conta de teste
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: space[3] },
  // Mínimo, não fixo: com fonte grande o círculo cresce com as iniciais.
  avatar: {
    minWidth: space[12] + space[2],
    aspectRatio: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: space[2],
    borderRadius: radius.full,
  },
  texts: { flex: 1 },
});
