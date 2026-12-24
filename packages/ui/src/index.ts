/**
 * Única porta de entrada do pacote. Importe sempre de '@omnistore/ui': um
 * subcaminho não casa com a chave do `shared` e viraria uma cópia por bundle.
 */
export {
  tabBarChrome,
  useRailInset,
  useReportTabBarScroll,
  useTabBarCompact,
  useTabBarInset,
} from './chrome/tabBarChrome';
export { AppBar, appBarHeader, focusAppBarHeader } from './components/AppBar';
export type { AppBarHeaderProps, AppBarProps } from './components/AppBar';
export { BottomSheet } from './components/BottomSheet';
export type { BottomSheetProps } from './components/BottomSheet';
export { Button } from './components/Button';
export type { ButtonProps } from './components/Button';
export { Card } from './components/Card';
export { Chip } from './components/Chip';
export type { ChipProps } from './components/Chip';
export { EmptyState } from './components/EmptyState';
export type { EmptyStateProps } from './components/EmptyState';
export { ErrorState } from './components/ErrorState';
export type { ErrorStateProps } from './components/ErrorState';
export { FormScreen } from './components/FormScreen';
export type { FormScreenProps } from './components/FormScreen';
export { IconButton } from './components/IconButton';
export type { IconButtonProps } from './components/IconButton';
export { ListItem } from './components/ListItem';
export type { ListItemProps } from './components/ListItem';
export { describePrice, PriceTag } from './components/PriceTag';
export type { PriceTagProps } from './components/PriceTag';
export { describeRating, Rating } from './components/Rating';
export { Screen } from './components/Screen';
export type { ScreenProps } from './components/Screen';
export { SearchBar } from './components/SearchBar';
export type { SearchBarProps } from './components/SearchBar';
export { SearchEntry } from './components/SearchEntry';
export type { SearchEntryProps } from './components/SearchEntry';
export { SegmentedControl } from './components/SegmentedControl';
export type { SegmentedControlProps } from './components/SegmentedControl';
export { Skeleton } from './components/Skeleton';
export type { SkeletonProps } from './components/Skeleton';
export { TextField } from './components/TextField';
export type { TextFieldProps } from './components/TextField';
export { FixedFooter } from './components/FixedFooter';
export type { FixedFooterProps } from './components/FixedFooter';
export { QuantityStepper } from './components/QuantityStepper';
export type { QuantityStepperProps } from './components/QuantityStepper';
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
export { useDelayedFlag } from './state/useDelayedFlag';
export { useTheme } from './theme/useTheme';
export type { Theme } from './theme/useTheme';
export { darkColors, lightColors } from './tokens/colors';
export type { ColorToken, Colors } from './tokens/colors';
export { elevation } from './tokens/elevation';
export {
  BORDER_WIDTH,
  contentMaxWidth,
  decorationOpacity,
  floatingTabBar,
  MEDIUM_WIDTH,
  MIN_TOUCH_TARGET,
  navRail,
  stateIconSize,
  stateOpacity,
  swipeRemoveDistance,
} from './tokens/layout';
export type { LayoutStyle } from './tokens/layout';
export {
  easing,
  iconPressScale,
  motion,
  pressScale,
  spring,
  stamp,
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
