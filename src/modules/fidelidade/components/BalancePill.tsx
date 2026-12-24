import React from 'react';
import { StyleSheet, View } from 'react-native';
import { radius, space, Text, useTheme } from '@omnistore/ui';
import { useCountingPoints } from '../hooks/useCountingPoints';
import { formatPoints } from '../rules/points';

/** Saldo compacto no cabeçalho dos cupons; conta até o novo valor. */
export function BalancePill({ points }: { points: number }) {
  const { colors } = useTheme();
  const shown = useCountingPoints(points);

  return (
    <View
      accessible
      accessibilityLabel={`Saldo: ${formatPoints(points)} pontos`}
      style={[styles.pill, { backgroundColor: colors.sunSoft }]}
    >
      <Text variant="label" color="sunText">
        {formatPoints(shown)} pts
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    paddingHorizontal: space[3],
    paddingVertical: space[1],
    marginRight: space[3],
    borderRadius: radius.full,
  },
});
