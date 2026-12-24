import type { ViewStyle } from 'react-native';

/** O que quem usa um componente pode ajustar: posição e largura, nunca aparência. */
export type LayoutStyle = Pick<
  ViewStyle,
  'margin' | 'marginTop' | 'marginBottom' | 'flex' | 'alignSelf' | 'width'
>;

/** Alvo de toque mínimo, em dp. */
export const MIN_TOUCH_TARGET = 48;
