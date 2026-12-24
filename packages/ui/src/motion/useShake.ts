import { useEffect } from 'react';
import {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { motion, shakeDistance } from '../tokens/motion';
import { useReducedMotion } from './reducedMotion';

// Duas idas e voltas e o retorno ao lugar.
const OFFSETS = [1, -1, 1, -1, 0];
const STEP = { duration: motion.base / OFFSETS.length };

/**
 * Estilo que treme na horizontal quando surge um erro ou quando `attempt`
 * muda com o erro ainda na tela. No movimento reduzido não faz nada.
 */
export function useShake(error: string | undefined, attempt: number) {
  const offset = useSharedValue(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!error || reduced) return;

    offset.set(
      withSequence(
        ...OFFSETS.map(side => withTiming(side * shakeDistance, STEP)),
      ),
    );
  }, [error, attempt, reduced, offset]);

  return useAnimatedStyle(() => ({
    transform: [{ translateX: offset.get() }],
  }));
}
