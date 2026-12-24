import React, { useEffect } from 'react';
import { StyleSheet } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { useReducedMotion } from '../motion/reducedMotion';
import { useTheme } from '../theme/useTheme';
import { badgeSize, BORDER_WIDTH } from '../tokens/layout';
import { badgePulseScale, motion, spring } from '../tokens/motion';
import { radius } from '../tokens/radius';
import { space } from '../tokens/spacing';
import { COMPACT_FONT_SCALE_LIMIT } from '../tokens/typography';
import { Text } from './Text';

const MAX_SHOWN = 99;

type BadgeProps = {
  count: number;
  /** Cada valor novo, diferente de zero, faz o contador pulsar uma vez. */
  pulseKey?: number;
};

/**
 * Contador sobre um ícone, posicionado no canto do pai. É decorativo para o
 * leitor de tela: o número vai no rótulo do controle que o contém.
 */
export function Badge({ count, pulseKey = 0 }: BadgeProps) {
  const { colors } = useTheme();
  const reduced = useReducedMotion();
  const scale = useSharedValue(1);
  const pulse = useAnimatedStyle(() => ({
    transform: [{ scale: scale.get() }],
  }));

  useEffect(() => {
    if (!pulseKey || reduced) return;

    scale.set(
      withSequence(
        withTiming(badgePulseScale, { duration: motion.press }),
        withSpring(1, spring.bouncy),
      ),
    );
  }, [pulseKey, reduced, scale]);

  if (count <= 0) return null;

  return (
    <Animated.View
      style={[
        styles.badge,
        { backgroundColor: colors.danger, borderColor: colors.surface },
        pulse,
      ]}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      <Text
        variant="caption"
        color="onPrimary"
        maxFontSizeMultiplier={COMPACT_FONT_SCALE_LIMIT}
      >
        {count > MAX_SHOWN ? `${MAX_SHOWN}+` : count}
      </Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  badge: {
    position: 'absolute',
    top: -space[2],
    left: space[3],
    minWidth: badgeSize,
    minHeight: badgeSize,
    paddingHorizontal: space[1],
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: BORDER_WIDTH,
    borderRadius: radius.full,
  },
});
