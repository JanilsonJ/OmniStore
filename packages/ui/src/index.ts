/**
 * Única porta de entrada do pacote. Importe sempre de '@omnistore/ui': um
 * subcaminho não casa com a chave do `shared` e viraria uma cópia por bundle.
 */
export {
  tabBarChrome,
  useReportTabBarScroll,
  useTabBarCompact,
  useTabBarInset,
} from './chrome/tabBarChrome';
export { AppBar, appBarHeader } from './components/AppBar';
export type { AppBarHeaderProps, AppBarProps } from './components/AppBar';
export { BottomSheet } from './components/BottomSheet';
export type { BottomSheetProps } from './components/BottomSheet';
export { Button } from './components/Button';
export type { ButtonProps } from './components/Button';
export { Card } from './components/Card';
export { FormScreen } from './components/FormScreen';
export type { FormScreenProps } from './components/FormScreen';
export { IconButton } from './components/IconButton';
export type { IconButtonProps } from './components/IconButton';
export { ListItem } from './components/ListItem';
export type { ListItemProps } from './components/ListItem';
export { Screen } from './components/Screen';
export type { ScreenProps } from './components/Screen';
export { SegmentedControl } from './components/SegmentedControl';
export type { SegmentedControlProps } from './components/SegmentedControl';
export { TextField } from './components/TextField';
export type { TextFieldProps } from './components/TextField';
export { FeedbackHost } from './feedback/FeedbackHost';
export { toast } from './feedback/toast';
export type { ToastOptions } from './feedback/toast';
export { motionPreference, useReducedMotion } from './motion/reducedMotion';
export { useStackAnimation } from './motion/useStackAnimation';
export type { StackAnimation } from './motion/useStackAnimation';
export { Badge } from './primitives/Badge';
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
export {
  BORDER_WIDTH,
  contentMaxWidth,
  floatingTabBar,
  MIN_TOUCH_TARGET,
} from './tokens/layout';
export type { LayoutStyle } from './tokens/layout';
export {
  easing,
  iconPressScale,
  motion,
  pressScale,
  spring,
  tabShift,
} from './tokens/motion';
export { radius } from './tokens/radius';
export { space } from './tokens/spacing';
export {
  COMPACT_FONT_SCALE_LIMIT,
  LARGE_FONT_SCALE,
  typography,
} from './tokens/typography';
export type { TextVariant } from './tokens/typography';
