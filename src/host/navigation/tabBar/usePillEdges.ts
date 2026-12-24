import { useEffect, useRef } from 'react';
import { useSharedValue, withSpring } from 'react-native-reanimated';
import { spring } from '@omnistore/ui';
import type { Slot } from './tabBarLayout';

/**
 * Bordas da pílula, na horizontal (barra) ou na vertical (trilho). A da frente usa uma mola mais rígida que a de trás, e é
 * essa diferença que faz a pílula esticar até a aba nova.
 */
export function usePillEdges(slot: Slot, index: number, reduced: boolean) {
  const start = useSharedValue(slot.start);
  const end = useSharedValue(slot.start + slot.width);
  const previousIndex = useRef(index);
  const target = slot.start + slot.width;

  useEffect(() => {
    const forward = index >= previousIndex.current;
    previousIndex.current = index;

    if (reduced) {
      start.set(slot.start);
      end.set(target);
      return;
    }
    start.set(withSpring(slot.start, forward ? spring.gentle : spring.snappy));
    end.set(withSpring(target, forward ? spring.snappy : spring.gentle));
  }, [slot.start, target, index, reduced, start, end]);

  return { start, end };
}
