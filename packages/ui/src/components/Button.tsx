import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';
import { Text } from '../primitives/Text';
import { useTheme } from '../theme/useTheme';
import type { ColorToken, Colors } from '../tokens/colors';
import {
  BORDER_WIDTH,
  controlHeight,
  LayoutStyle,
  MIN_TOUCH_TARGET,
  stateOpacity,
} from '../tokens/layout';
import { radius } from '../tokens/radius';
import { space } from '../tokens/spacing';

export type ButtonProps = {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  /** Mostra o indicador sem mudar a largura e bloqueia o toque. */
  loading?: boolean;
  disabled?: boolean;
  style?: LayoutStyle;
  testID?: string;
  /** Por padrão, o próprio `label`. */
  accessibilityLabel?: string;
};

type Variant = NonNullable<ButtonProps['variant']>;

const PALETTE: Record<
  Variant,
  { background?: ColorToken; border?: ColorToken; content: ColorToken }
> = {
  primary: { background: 'primary', content: 'onPrimary' },
  secondary: { background: 'primarySoft', content: 'onPrimarySoft' },
  outline: { border: 'borderStrong', content: 'text' },
  ghost: { content: 'primary' },
};

function surfaceColors(variant: Variant, colors: Colors) {
  const { background, border } = PALETTE[variant];

  return {
    backgroundColor: background ? colors[background] : 'transparent',
    borderColor: border ? colors[border] : 'transparent',
  };
}

export function Button({
  label,
  onPress,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  style,
  testID,
  accessibilityLabel = label,
}: ButtonProps) {
  const { colors } = useTheme();
  const { content } = PALETTE[variant];
  const blocked = disabled || loading;

  return (
    // A área de toque fica por fora para o tamanho sm (40) não baixar de 48.
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled: blocked, busy: loading }}
      disabled={blocked}
      onPress={onPress}
      style={[styles.target, style]}
      testID={testID}
    >
      {({ pressed }) => (
        <View
          style={[
            styles.surface,
            styles[size],
            surfaceColors(variant, colors),
            pressed && styles.pressed,
            disabled && styles.disabled,
          ]}
        >
          {/* Invisível em vez de removido: é ele que segura a largura. */}
          <View style={loading && styles.hidden}>
            <Text variant="label" color={content}>
              {label}
            </Text>
          </View>
          {loading && (
            <ActivityIndicator
              color={colors[content]}
              style={StyleSheet.absoluteFill}
            />
          )}
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  target: { minHeight: MIN_TOUCH_TARGET, justifyContent: 'center' },
  surface: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: BORDER_WIDTH,
    borderRadius: radius.lg,
    paddingVertical: space[2],
  },
  // minHeight, não height: com fonte grande o botão cresce em vez de cortar.
  sm: { minHeight: controlHeight.sm, paddingHorizontal: space[3] },
  md: { minHeight: controlHeight.md, paddingHorizontal: space[4] },
  lg: { minHeight: controlHeight.lg, paddingHorizontal: space[6] },
  pressed: { opacity: stateOpacity.pressed },
  disabled: { opacity: stateOpacity.disabled },
  hidden: { opacity: 0 },
});
