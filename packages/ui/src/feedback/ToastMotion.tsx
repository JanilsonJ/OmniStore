import React, { ReactNode } from 'react';
import { GestureDetector, usePanGesture } from 'react-native-gesture-handler';
import Animated, {
  FadeInDown,
  FadeOutDown,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { motion } from '../tokens/motion';
import { space } from '../tokens/spacing';

// Abaixo da folga o toque ainda é um toque, e o botão da ação funciona.
const DRAG_SLOP = space[2];
const DISMISS_DISTANCE = space[6];

type Props = {
  children: ReactNode;
  onDismiss: () => void;
  /** Avisa quando o dedo está arrastando, para o toast não expirar no meio. */
  onDragChange: (dragging: boolean) => void;
};

/** Entrada, saída e arrasto para baixo do toast. */
export function ToastMotion({ children, onDismiss, onDragChange }: Props) {
  const offset = useSharedValue(0);

  // Os callbacks viram worklets e rodam na thread de UI.
  const pan = usePanGesture({
    activeOffsetY: DRAG_SLOP,
    onActivate: () => {
      scheduleOnRN(onDragChange, true);
    },
    onUpdate: event => {
      offset.set(Math.max(0, event.translationY));
    },
    onDeactivate: event => {
      scheduleOnRN(onDragChange, false);

      if (!event.canceled && event.translationY > DISMISS_DISTANCE) {
        scheduleOnRN(onDismiss);
        return;
      }
      offset.set(withTiming(0, { duration: motion.fast }));
    },
  });

  const dragStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: offset.get() }],
  }));

  return (
    // Duas views: a animação de entrada e o arrasto mexem no mesmo transform.
    <Animated.View
      entering={FadeInDown.duration(motion.screen)}
      exiting={FadeOutDown.duration(motion.fast)}
    >
      <GestureDetector gesture={pan}>
        <Animated.View style={dragStyle}>{children}</Animated.View>
      </GestureDetector>
    </Animated.View>
  );
}
