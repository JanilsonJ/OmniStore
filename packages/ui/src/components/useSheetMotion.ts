import { useEffect, useState } from 'react';
import { useWindowDimensions } from 'react-native';
import { usePanGesture } from 'react-native-gesture-handler';
import {
  Easing,
  ReduceMotion,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { useReducedMotion } from '../motion/reducedMotion';
import { easing, motion, spring } from '../tokens/motion';
import { space } from '../tokens/spacing';

const EXIT = { duration: motion.fast, easing: Easing.bezier(...easing.exit) };
// `Never` porque, no padrão, o Reanimated pularia o próprio fade reduzido.
const REDUCED_FADE = {
  duration: motion.reducedFade,
  reduceMotion: ReduceMotion.Never,
};
const DISMISS_DISTANCE = space[12];

/**
 * Entrada, saída e arrasto do painel. `mounted` continua `true` depois de
 * `visible` virar `false`, até a animação de saída terminar.
 */
export function useSheetMotion(visible: boolean, onClose: () => void) {
  const { height: windowHeight } = useWindowDimensions();
  const reduced = useReducedMotion();
  const [mounted, setMounted] = useState(visible);
  // Deslocamento para baixo; começa fora da tela.
  const offset = useSharedValue(windowHeight);
  const fade = useSharedValue(0);
  const height = useSharedValue(0);

  if (visible && !mounted) setMounted(true);

  useEffect(() => {
    if (!mounted) return;

    if (visible) {
      if (reduced) {
        offset.set(0);
        fade.set(withTiming(1, REDUCED_FADE));
        return;
      }
      fade.set(1);
      offset.set(withSpring(0, spring.gentle));
      return;
    }

    const unmount = (finished?: boolean) => {
      'worklet';
      if (finished) scheduleOnRN(setMounted, false);
    };
    if (reduced) {
      fade.set(withTiming(0, REDUCED_FADE, unmount));
    } else {
      offset.set(withTiming(height.get(), EXIT, unmount));
    }
  }, [mounted, visible, reduced, offset, fade, height]);

  // Arrastar é controle, não enfeite: continua no movimento reduzido.
  const drag = usePanGesture({
    activeOffsetY: space[2],
    onUpdate: event => {
      offset.set(Math.max(0, event.translationY));
    },
    onDeactivate: event => {
      if (!event.canceled && event.translationY > DISMISS_DISTANCE) {
        scheduleOnRN(onClose);
        return;
      }
      offset.set(reduced ? 0 : withSpring(0, spring.gentle));
    },
  });

  const sheetStyle = useAnimatedStyle(() => ({
    opacity: reduced ? fade.get() : 1,
    transform: [{ translateY: offset.get() }],
  }));
  // O véu acompanha o quanto do painel está à vista.
  const backdropStyle = useAnimatedStyle(() => {
    const shown =
      height.get() > 0 ? 1 - Math.min(offset.get() / height.get(), 1) : 0;

    return { opacity: fade.get() * shown };
  });

  return {
    mounted,
    drag,
    sheetStyle,
    backdropStyle,
    measure: (value: number) => height.set(value),
  };
}
