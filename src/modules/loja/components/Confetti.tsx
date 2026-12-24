import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  SharedValue,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { easing, motion, space, useTheme } from '@omnistore/ui';

const PIECES = 18;
const TONES = ['primary', 'sun', 'success', 'danger'] as const;

type PieceProps = {
  index: number;
  color: string;
  progress: SharedValue<number>;
};

function Piece({ index, color, progress }: PieceProps) {
  const angle = (index / PIECES) * 2 * Math.PI;
  // Três alcances alternados, para não formar um círculo certinho.
  const reach = space[12] * (1.5 + (index % 3) / 2);

  const fall = useAnimatedStyle(() => {
    const p = progress.get();

    return {
      opacity: 1 - p * p,
      transform: [
        { translateX: Math.cos(angle) * reach * p },
        // O termo quadrático é a gravidade puxando os pedaços.
        { translateY: Math.sin(angle) * reach * p + space[12] * p * p },
        { rotate: `${p * (index % 2 ? 360 : -360)}deg` },
      ],
    };
  });

  return (
    <Animated.View style={[styles.piece, { backgroundColor: color }, fall]} />
  );
}

/**
 * Estouro curto, uma vez, a partir do centro do pai. Quem usa decide se o
 * movimento está liberado.
 */
export function Confetti() {
  const { colors } = useTheme();
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.set(
      withTiming(1, {
        duration: motion.celebrate,
        easing: Easing.bezier(...easing.enter),
      }),
    );
  }, [progress]);

  return (
    <View
      pointerEvents="none"
      importantForAccessibility="no-hide-descendants"
      style={styles.origin}
    >
      {Array.from({ length: PIECES }, (_, index) => (
        <Piece
          key={index}
          index={index}
          color={colors[TONES[index % TONES.length]]}
          progress={progress}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  origin: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  piece: {
    position: 'absolute',
    width: space[2],
    height: space[3],
    borderRadius: space[1] / 2,
  },
});
