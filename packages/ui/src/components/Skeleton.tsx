import React, { useEffect } from 'react';
import type { DimensionValue } from 'react-native';
import Animated, {
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { useReducedMotion } from '../motion/reducedMotion';
import { useTheme } from '../theme/useTheme';
import { stateOpacity } from '../tokens/layout';
import { motion } from '../tokens/motion';
import { radius } from '../tokens/radius';

export type SkeletonProps = {
  width?: DimensionValue;
  height?: number;
  /** No lugar de `height`, para áreas de imagem. */
  aspectRatio?: number;
};

/**
 * Bloco no formato do conteúdo que está carregando. Pulsa devagar e fica parado
 * no movimento reduzido. Fica fora do leitor de tela: quem agrupa os blocos diz
 * o que está carregando. Combine com `useDelayedFlag`.
 */
export function Skeleton({
  width = '100%',
  height,
  aspectRatio,
}: SkeletonProps) {
  const { colors } = useTheme();
  const reduced = useReducedMotion();
  const opacity = useSharedValue(1);

  useEffect(() => {
    if (reduced) return;

    opacity.set(
      withRepeat(
        withTiming(stateOpacity.disabled, { duration: motion.celebrate }),
        -1,
        true,
      ),
    );
    return () => {
      cancelAnimation(opacity);
      opacity.set(1);
    };
  }, [reduced, opacity]);

  const pulse = useAnimatedStyle(() => ({ opacity: opacity.get() }));

  return (
    <Animated.View
      style={[
        {
          width,
          height,
          aspectRatio,
          backgroundColor: colors.muted,
          borderRadius: radius.md,
        },
        pulse,
      ]}
    />
  );
}
