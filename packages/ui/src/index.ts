/**
 * Única porta de entrada do pacote. Importe sempre de '@omnistore/ui': um
 * subcaminho não casa com a chave do `shared` e viraria uma cópia por bundle.
 */
export { Button } from './components/Button';
export type { ButtonProps } from './components/Button';
export { FeedbackHost } from './feedback/FeedbackHost';
export { toast } from './feedback/toast';
export type { ToastOptions } from './feedback/toast';
export { Icon } from './primitives/Icon';
export type { IconProps } from './primitives/Icon';
export type { IconName } from './primitives/iconDrawings';
export { Text } from './primitives/Text';
export type { TextProps } from './primitives/Text';
export { useTheme } from './theme/useTheme';
export type { Theme } from './theme/useTheme';
export { darkColors, lightColors } from './tokens/colors';
export type { ColorToken, Colors } from './tokens/colors';
export { elevation } from './tokens/elevation';
export type { LayoutStyle } from './tokens/layout';
export { motion, pressScale } from './tokens/motion';
export { radius } from './tokens/radius';
export { space } from './tokens/spacing';
export { typography } from './tokens/typography';
export type { TextVariant } from './tokens/typography';
