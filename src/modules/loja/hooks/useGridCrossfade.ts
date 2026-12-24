import { useLayoutEffect, useRef } from 'react';
import {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { motion, stateOpacity, useReducedMotion } from '@omnistore/ui';

const FADE = { duration: motion.fast };

/**
 * Estilo dos cartões ao filtrar ou buscar: os antigos apagam enquanto a lista
 * nova não chega, e ela surge de uma vez, sem cascata. Só a opacidade dos
 * cartões muda; o cabeçalho com os chips continua firme.
 */
export function useGridCrossfade(filtersKey: string, stale: boolean) {
  const reduced = useReducedMotion();
  const opacity = useSharedValue(1);
  const shownKey = useRef(filtersKey);

  // Antes de pintar, senão a lista nova pisca acesa antes de surgir.
  useLayoutEffect(() => {
    if (stale) {
      const dim = stateOpacity.disabled;
      opacity.set(reduced ? dim : withTiming(dim, FADE));
      return;
    }

    const changed = shownKey.current !== filtersKey;
    shownKey.current = filtersKey;
    if (reduced) {
      opacity.set(1);
      return;
    }
    // Vinda do cache, a lista nunca apagou: apaga agora para surgir igual.
    opacity.set(
      changed
        ? withSequence(
            withTiming(stateOpacity.disabled, { duration: 0 }),
            withTiming(1, FADE),
          )
        : withTiming(1, FADE),
    );
  }, [filtersKey, stale, reduced, opacity]);

  return useAnimatedStyle(() => ({ opacity: opacity.get() }));
}
