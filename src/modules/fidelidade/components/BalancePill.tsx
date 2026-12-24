import React from 'react';
import { StyleSheet, View } from 'react-native';
import {
  COMPACT_FONT_SCALE_LIMIT,
  radius,
  space,
  useTheme,
} from '@omnistore/ui';
import { formatPoints } from '../rules/points';
import { CountingPoints } from './CountingPoints';

/** Saldo compacto no cabeçalho dos cupons; conta até o novo valor. */
export function BalancePill({ points }: { points: number }) {
  const { colors } = useTheme();

  return (
    <View
      accessible
      accessibilityLabel={`Saldo: ${formatPoints(points)} pontos`}
      style={[styles.pill, { backgroundColor: colors.sunSoft }]}
    >
      {/* Um contador no cabeçalho: com teto, não espreme o título. */}
      <CountingPoints
        value={points}
        suffix=" pts"
        variant="label"
        color="sunText"
        maxFontSizeMultiplier={COMPACT_FONT_SCALE_LIMIT}
      />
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
