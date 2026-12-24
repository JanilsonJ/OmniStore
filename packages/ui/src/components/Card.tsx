import React, { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '../theme/useTheme';
import { BORDER_WIDTH } from '../tokens/layout';
import { radius } from '../tokens/radius';

/** Superfície com borda que agrupa conteúdo, como linhas de lista. */
export function Card({ children }: { children: ReactNode }) {
  const { colors } = useTheme();

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: colors.surface, borderColor: colors.border },
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: BORDER_WIDTH,
    borderRadius: radius.xl,
    overflow: 'hidden',
  },
});
