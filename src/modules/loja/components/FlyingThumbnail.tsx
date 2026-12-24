import React, { useEffect } from 'react';
import { Image, StyleSheet } from 'react-native';
import Animated, {
  Easing,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { motion, radius, space, useTheme } from '@omnistore/ui';

export type Point = { x: number; y: number };

export type Flight = {
  id: number;
  imageUri: string;
  /** Centros, em relação à camada de voo. */
  from: Point;
  to: Point;
  onArrive: () => void;
};

const SIZE = space[12];
const LANDING_SCALE = 0.4;

type Props = {
  flight: Flight;
  /** Precisa ser estável: trocá-lo reiniciaria o voo. */
  onLand: (flight: Flight) => void;
};

/** Miniatura que voa em curva: sai mais de lado e chega mais de cima. */
export function FlyingThumbnail({ flight, onLand }: Props) {
  const { imageUri, from, to } = flight;
  const { colors } = useTheme();
  const progress = useSharedValue(0);

  useEffect(() => {
    const land = () => onLand(flight);

    progress.set(
      withTiming(
        1,
        { duration: motion.hero, easing: Easing.inOut(Easing.quad) },
        () => {
          scheduleOnRN(land);
        },
      ),
    );
  }, [flight, onLand, progress]);

  const path = useAnimatedStyle(() => {
    const p = progress.get();
    const across = 1 - (1 - p) * (1 - p);

    return {
      transform: [
        { translateX: interpolate(across, [0, 1], [from.x, to.x]) - SIZE / 2 },
        { translateY: interpolate(p * p, [0, 1], [from.y, to.y]) - SIZE / 2 },
        { scale: interpolate(p, [0, 1], [1, LANDING_SCALE]) },
      ],
    };
  });

  return (
    <Animated.View
      pointerEvents="none"
      importantForAccessibility="no-hide-descendants"
      style={[
        styles.thumbnail,
        { backgroundColor: colors.surface, borderColor: colors.primary },
        path,
      ]}
    >
      <Image source={{ uri: imageUri }} style={styles.image} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  thumbnail: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: SIZE,
    height: SIZE,
    padding: space[1],
    borderWidth: space[1] / 2,
    borderRadius: radius.full,
    overflow: 'hidden',
  },
  image: { flex: 1, borderRadius: radius.full },
});
