import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { MIN_TOUCH_TARGET, radius, space, Text, useTheme } from '@omnistore/ui';

type Props = {
  label: string;
  checked: boolean;
  onPress: () => void;
};

/** Linha de escolha única, com o marcador à direita. */
export function SortOption({ label, checked, onPress }: Props) {
  const { colors } = useTheme();

  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ checked }}
      accessibilityLabel={label}
      onPress={onPress}
      style={styles.row}
    >
      <View style={styles.label}>
        <Text variant={checked ? 'label' : 'body'}>{label}</Text>
      </View>
      <View
        style={[
          styles.ring,
          { borderColor: checked ? colors.primary : colors.borderStrong },
        ]}
      >
        {checked && (
          <View style={[styles.dot, { backgroundColor: colors.primary }]} />
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[3],
    minHeight: MIN_TOUCH_TARGET,
  },
  label: { flex: 1 },
  ring: {
    width: space[5],
    height: space[5],
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: space[1] / 2,
    borderRadius: radius.full,
  },
  dot: { width: space[2], height: space[2], borderRadius: radius.full },
});
