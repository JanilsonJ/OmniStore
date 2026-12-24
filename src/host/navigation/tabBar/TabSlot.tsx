import React, { ReactNode } from 'react';
import { StyleSheet } from 'react-native';
import Animated, {
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { spring } from '@omnistore/ui';

type Props = {
  width: number;
  reduced: boolean;
  children: ReactNode;
};

/** Largura animada de uma aba, igual nas duas camadas da barra. */
export function TabSlot({ width, reduced, children }: Props) {
  const widthStyle = useAnimatedStyle(() => ({
    width: reduced ? width : withSpring(width, spring.snappy),
  }));

  return (
    <Animated.View style={[styles.slot, widthStyle]}>{children}</Animated.View>
  );
}

const styles = StyleSheet.create({
  slot: { height: '100%' },
});
