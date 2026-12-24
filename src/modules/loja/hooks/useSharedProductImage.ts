import { Easing, SharedTransition } from 'react-native-reanimated';
import { easing, motion, useReducedMotion } from '@omnistore/ui';

const TRANSITION = SharedTransition.duration(motion.hero).easing(
  Easing.bezier(...easing.standard),
);

/**
 * Props da foto que vai do cartão do catálogo à página do produto. Vão nos dois
 * lados: a volta usa a transição de quem está saindo. `enabled` é falso quando
 * não se veio do cartão.
 */
export function useSharedProductImage(productId: number, enabled = true) {
  const reduced = useReducedMotion();

  return {
    sharedTransitionTag:
      reduced || !enabled ? undefined : `loja-product-${productId}`,
    sharedTransitionStyle: TRANSITION,
  };
}
