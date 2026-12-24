import { useEffect, useState } from 'react';
import {
  Easing,
  useAnimatedReaction,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { easing, motion, useReducedMotion } from '@omnistore/ui';

/**
 * O número a mostrar enquanto o saldo conta até o novo valor. Começa já no
 * valor atual e só anima mudanças, para nunca piscar. Com `active` falso
 * (tela coberta) a contagem espera a tela voltar. Os worklets são escritos
 * aqui, na Fidelidade: vêm do bundle do remote.
 */
export function useCountingPoints(value: number, active = true): number {
  const reduced = useReducedMotion();
  const counter = useSharedValue(value);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    if (!active) return;

    counter.set(
      reduced
        ? value
        : withTiming(value, {
            duration: motion.celebrate,
            easing: Easing.bezier(...easing.enter),
          }),
    );
  }, [value, active, reduced, counter]);

  useAnimatedReaction(
    () => Math.round(counter.get()),
    (next, previous) => {
      if (next !== previous) scheduleOnRN(setShown, next);
    },
  );

  // Sem movimento, o valor final aparece direto, sem um quadro com o antigo.
  return reduced && active ? value : shown;
}
