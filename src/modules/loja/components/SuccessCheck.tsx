import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedProps,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';
import {
  easing,
  motion,
  radius,
  space,
  stateIconSize,
  useReducedMotion,
  useTheme,
} from '@omnistore/ui';

// O "check" dos ícones do app, na grade de 24, e o comprimento do traço nela.
const CHECK = 'm4.5 12.5 5 5 10-11';
const LENGTH = 22;

const AnimatedPath = Animated.createAnimatedComponent(Path);

/** "Check" que se desenha; no movimento reduzido já aparece pronto. */
export function SuccessCheck() {
  const { colors } = useTheme();
  const reduced = useReducedMotion();
  const drawn = useSharedValue(reduced ? 1 : 0);

  useEffect(() => {
    drawn.set(
      reduced
        ? 1
        : withTiming(1, {
            duration: motion.celebrate,
            easing: Easing.bezier(...easing.enter),
          }),
    );
  }, [reduced, drawn]);

  const stroke = useAnimatedProps(() => ({
    strokeDashoffset: LENGTH * (1 - drawn.get()),
  }));

  return (
    <View style={[styles.box, { backgroundColor: colors.primarySoft }]}>
      <Svg width={space[12]} height={space[12]} viewBox="0 0 24 24">
        <AnimatedPath
          animatedProps={stroke}
          d={CHECK}
          fill="none"
          stroke={colors.primary}
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={LENGTH}
        />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    width: stateIconSize,
    height: stateIconSize,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.xl,
  },
});
