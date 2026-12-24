import React from 'react';
import { StyleSheet, View } from 'react-native';
import { radius, space, useTheme } from '@omnistore/ui';

/** Símbolo da marca: um anel (o conjunto) e um ponto solar (a recompensa). */
export function BrandMark() {
  const { colors } = useTheme();

  return (
    <View
      style={[styles.square, { backgroundColor: colors.primary }]}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      <View style={[styles.ring, { borderColor: colors.onPrimary }]} />
      <View style={[styles.dot, { backgroundColor: colors.sun }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  square: {
    width: space[12] + space[3],
    height: space[12] + space[3],
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.xl,
  },
  ring: {
    width: space[8],
    height: space[8],
    borderWidth: space[1],
    borderRadius: radius.full,
  },
  dot: {
    position: 'absolute',
    top: space[3],
    right: space[3],
    width: space[3],
    height: space[3],
    borderRadius: radius.full,
  },
});
