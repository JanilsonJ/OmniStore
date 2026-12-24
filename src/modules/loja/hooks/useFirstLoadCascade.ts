import { useEffect } from 'react';
import { FadeInDown } from 'react-native-reanimated';
import { motion, useReducedMotion } from '@omnistore/ui';

const MAX_ITEMS = 6;

// No módulo: repetida a cada visita, a cascata viraria espera.
let hasPlayed = false;

/**
 * Animação de entrada dos primeiros cartões, só na primeira vez que o catálogo
 * aparece.
 */
export function useFirstLoadCascade(loaded: boolean) {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (loaded) hasPlayed = true;
  }, [loaded]);

  return (index: number) =>
    hasPlayed || reduced || index >= MAX_ITEMS
      ? undefined
      : FadeInDown.delay(index * motion.stagger).duration(motion.screen);
}
