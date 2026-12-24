import type { ViewStyle } from 'react-native';

/** O que quem usa um componente pode ajustar: posição e largura, nunca aparência. */
export type LayoutStyle = Pick<
  ViewStyle,
  'margin' | 'marginTop' | 'marginBottom' | 'flex' | 'alignSelf' | 'width'
>;

/** Alvo de toque mínimo, em dp. */
export const MIN_TOUCH_TARGET = 48;

/** Alturas mínimas de botões e campos, em dp. */
export const controlHeight = { sm: 40, md: 48, lg: 56 } as const;

export const BORDER_WIDTH = 1;

export const stateOpacity = { pressed: 0.8, disabled: 0.5 } as const;
