import React, { ReactNode } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import type { SharedValue } from 'react-native-reanimated';
import { tabAccessibilityLabel, TabName } from './tabs';

type Props = {
  name: TabName;
  index: number;
  total: number;
  selected: boolean;
  cartCount: number;
  /** Índice da aba sob o dedo, ou -1. */
  pressedIndex: SharedValue<number>;
  onPress: (index: number) => void;
  onLongPress: (index: number) => void;
  children: ReactNode;
};

/** O alvo de toque de uma aba, igual na barra e no trilho. */
export function TabButton({
  name,
  index,
  total,
  selected,
  cartCount,
  pressedIndex,
  onPress,
  onLongPress,
  children,
}: Props) {
  return (
    <Pressable
      accessibilityRole="tab"
      accessibilityState={{ selected }}
      accessibilityLabel={tabAccessibilityLabel(
        name,
        cartCount,
        index + 1,
        total,
      )}
      onPress={() => onPress(index)}
      onLongPress={() => onLongPress(index)}
      onPressIn={() => pressedIndex.set(index)}
      onPressOut={() => pressedIndex.set(-1)}
      style={styles.pressable}
      testID={`tab-${name}`}
    >
      {children}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pressable: { flex: 1 },
});
