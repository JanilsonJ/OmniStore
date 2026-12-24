import React from 'react';
import { StyleSheet, View } from 'react-native';
import { space, Text } from '@omnistore/ui';
import type { User } from '../../shared/types/auth';
import { InitialsAvatar } from './InitialsAvatar';

/** Iniciais, nome e usuário de quem está na conta. */
export function UserHeader({ user }: { user: User }) {
  return (
    <View accessible style={styles.row}>
      <InitialsAvatar user={user} size={space[12] + space[2]} />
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
  texts: { flex: 1 },
});
