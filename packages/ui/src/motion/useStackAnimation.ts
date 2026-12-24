import { useReducedMotion } from './reducedMotion';

export type StackAnimation = 'fade' | 'slide_from_right' | 'slide_from_bottom';

/**
 * Animação de uma tela do native-stack, respeitando o movimento reduzido. No
 * Android a duração é a do sistema.
 */
export function useStackAnimation(animation: StackAnimation): StackAnimation {
  return useReducedMotion() ? 'fade' : animation;
}
