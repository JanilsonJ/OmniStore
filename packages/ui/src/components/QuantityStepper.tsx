import React, { useLayoutEffect, useRef } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { useReducedMotion } from '../motion/reducedMotion';
import { Text } from '../primitives/Text';
import { useTheme } from '../theme/useTheme';
import { motion } from '../tokens/motion';
import { radius } from '../tokens/radius';
import { space } from '../tokens/spacing';
import { typography } from '../tokens/typography';
import { IconButton } from './IconButton';

export type QuantityStepperProps = {
  quantity: number;
  /** Nome do item, usado para anunciar os botões e a quantidade. */
  accessibilityLabel: string;
  onIncrement: () => void;
  /** Com quantidade 1 o botão vira lixeira, e esta chamada deve remover. */
  onDecrement: () => void;
};

/** O número novo entra por baixo quando aumenta e por cima quando diminui. */
function RollingNumber({ value }: { value: number }) {
  const reduced = useReducedMotion();
  const previous = useRef(value);
  const offset = useSharedValue(0);

  // Antes de pintar, senão o número novo pisca no lugar antes de rolar.
  useLayoutEffect(() => {
    const direction = Math.sign(value - previous.current);
    previous.current = value;
    if (!direction || reduced) return;

    offset.set(
      withSequence(
        withTiming(direction * typography.label.lineHeight, { duration: 0 }),
        withTiming(0, { duration: motion.fast }),
      ),
    );
  }, [value, reduced, offset]);

  const roll = useAnimatedStyle(() => ({
    transform: [{ translateY: offset.get() }],
  }));

  return (
    <Animated.View style={roll}>
      <Text variant="label" align="center">
        {value}
      </Text>
    </Animated.View>
  );
}

/** Menos (ou lixeira), quantidade e mais. */
export function QuantityStepper({
  quantity,
  accessibilityLabel,
  onIncrement,
  onDecrement,
}: QuantityStepperProps) {
  const { colors } = useTheme();
  const removes = quantity <= 1;

  return (
    <View style={[styles.pill, { backgroundColor: colors.muted }]}>
      <IconButton
        icon={removes ? 'trash' : 'minus'}
        accessibilityLabel={
          removes
            ? `Remover ${accessibilityLabel}`
            : `Diminuir a quantidade de ${accessibilityLabel}`
        }
        onPress={onDecrement}
      />
      <View
        accessible
        accessibilityLabel={`Quantidade: ${quantity}`}
        accessibilityLiveRegion="polite"
        style={styles.value}
      >
        <RollingNumber value={quantity} />
      </View>
      <IconButton
        icon="plus"
        accessibilityLabel={`Aumentar a quantidade de ${accessibilityLabel}`}
        onPress={onIncrement}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    borderRadius: radius.full,
  },
  value: { minWidth: space[8], overflow: 'hidden' },
});
