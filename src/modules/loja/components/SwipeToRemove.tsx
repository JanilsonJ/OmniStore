import React, { ReactNode } from 'react';
import { StyleSheet, View, useWindowDimensions } from 'react-native';
import { GestureDetector, usePanGesture } from 'react-native-gesture-handler';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import {
  Icon,
  motion,
  radius,
  space,
  spring,
  swipeRemoveDistance,
  useReducedMotion,
  useTheme,
} from '@omnistore/ui';

// Abaixo da folga o toque ainda é um toque; na vertical, quem rola é a lista.
const DRAG_SLOP = space[3];

type Props = {
  children: ReactNode;
  onRemove: () => void;
};

/**
 * Arrasta a linha para a esquerda. Solta além da distância, remove; antes dela,
 * volta. O gesto é escrito aqui, na Loja: os worklets vêm do bundle do remote.
 */
export function SwipeToRemove({ children, onRemove }: Props) {
  const { colors } = useTheme();
  const reduced = useReducedMotion();
  const { width } = useWindowDimensions();
  const offset = useSharedValue(0);

  // Os callbacks viram worklets e rodam na thread de UI.
  const pan = usePanGesture({
    activeOffsetX: [-DRAG_SLOP, DRAG_SLOP],
    failOffsetY: [-DRAG_SLOP, DRAG_SLOP],
    onUpdate: event => {
      offset.set(Math.min(0, event.translationX));
    },
    onDeactivate: event => {
      if (!event.canceled && event.translationX < -swipeRemoveDistance) {
        if (reduced) {
          scheduleOnRN(onRemove);
          return;
        }
        offset.set(
          withTiming(-width, { duration: motion.fast }, finished => {
            if (finished) scheduleOnRN(onRemove);
          }),
        );
        return;
      }
      // Voltar é resposta ao gesto, não enfeite: sem mola, vai direto.
      offset.set(reduced ? 0 : withSpring(0, spring.snappy));
    },
  });

  const dragStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: offset.get() }],
  }));
  // Só aparece durante o arrasto, para não vazar pelas bordas do cartão.
  const revealStyle = useAnimatedStyle(() => ({
    opacity: offset.get() < 0 ? 1 : 0,
  }));

  return (
    <View>
      <Animated.View
        importantForAccessibility="no-hide-descendants"
        style={[
          styles.reveal,
          { backgroundColor: colors.dangerSoft },
          revealStyle,
        ]}
      >
        <Icon name="trash" color="danger" />
      </Animated.View>
      <GestureDetector gesture={pan}>
        <Animated.View style={dragStyle}>{children}</Animated.View>
      </GestureDetector>
    </View>
  );
}

const styles = StyleSheet.create({
  reveal: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: 'flex-end',
    justifyContent: 'center',
    paddingRight: space[6],
    borderRadius: radius.xl,
  },
});
