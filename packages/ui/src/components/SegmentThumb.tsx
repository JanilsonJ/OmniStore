import React from 'react';
import { StyleSheet } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  withTiming,
} from 'react-native-reanimated';
import { useReducedMotion } from '../motion/reducedMotion';
import { useTheme } from '../theme/useTheme';
import { elevation } from '../tokens/elevation';
import { easing, motion } from '../tokens/motion';
import { radius } from '../tokens/radius';

const SLIDE = {
  duration: motion.base,
  easing: Easing.bezier(...easing.standard),
};

/** Fundo que desliza até a opção escolhida do `SegmentedControl`. */
export function SegmentThumb({
  index,
  width,
}: {
  index: number;
  width: number;
}) {
  const { colors } = useTheme();
  const reduced = useReducedMotion();
  const target = index * width;
  const slideStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: reduced ? target : withTiming(target, SLIDE) }],
  }));

  return (
    <Animated.View
      style={[
        styles.thumb,
        { width, backgroundColor: colors.surface },
        slideStyle,
      ]}
    />
  );
}

const styles = StyleSheet.create({
  thumb: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    borderRadius: radius.md,
    boxShadow: elevation.e1,
  },
});
