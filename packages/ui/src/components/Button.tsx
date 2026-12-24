import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';
import { Icon } from '../primitives/Icon';
import type { IconName } from '../primitives/iconDrawings';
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
  /**
   * Significado da ação. `danger` (fundo suave) e `loyalty` (amarelo solar,
   * ações de pontos) têm uma só aparência cada e ignoram o `variant`.
   */
  tone?: 'neutral' | 'danger' | 'loyalty';
  size?: 'sm' | 'md' | 'lg';
  /** Ícone antes do rótulo. */
  leading?: IconName;
  /** Ícone depois do rótulo. */
  trailing?: IconName;
  /** Mostra o indicador sem mudar a largura e bloqueia o toque. */
  loading?: boolean;
  disabled?: boolean;
  style?: LayoutStyle;
  testID?: string;
  /** Por padrão, o próprio `label`. */
  accessibilityLabel?: string;
};

type Variant = NonNullable<ButtonProps['variant']>;

type Palette = {
  background?: ColorToken;
  border?: ColorToken;
  content: ColorToken;
};

const TONES: Record<'danger' | 'loyalty', Palette> = {
  danger: { background: 'dangerSoft', content: 'danger' },
  loyalty: { background: 'sun', content: 'onSun' },
};

const PALETTE: Record<Variant, Palette> = {
  primary: { background: 'primary', content: 'onPrimary' },
  secondary: { background: 'primarySoft', content: 'onPrimarySoft' },
  outline: { border: 'borderStrong', content: 'text' },
  ghost: { content: 'primary' },
};

function surfaceColors({ background, border }: Palette, colors: Colors) {
  return {
    backgroundColor: background ? colors[background] : 'transparent',
    borderColor: border ? colors[border] : 'transparent',
  };
}

export function Button({
  label,
  onPress,
  variant = 'primary',
  tone = 'neutral',
  size = 'md',
  leading,
  trailing,
  loading = false,
  disabled = false,
  style,
  testID,
  accessibilityLabel = label,
}: ButtonProps) {
  const { colors } = useTheme();
  const palette = tone === 'neutral' ? PALETTE[variant] : TONES[tone];
  const { content } = palette;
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
            surfaceColors(palette, colors),
            pressed && styles.pressed,
            disabled && styles.disabled,
          ]}
        >
          {/* Invisível em vez de removido: é ele que segura a largura. */}
          <View style={[styles.content, loading && styles.hidden]}>
            {leading && <Icon name={leading} color={content} size="sm" />}
            <View style={styles.label}>
              {/* Com ícone antes, um rótulo quebrado fica junto dele. */}
              <Text
                variant="label"
                color={content}
                align={leading ? undefined : 'center'}
              >
                {label}
              </Text>
            </View>
            {trailing && <Icon name={trailing} color={content} size="sm" />}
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
  content: { flexDirection: 'row', alignItems: 'center', gap: space[2] },
  // Rótulo comprido com fonte grande quebra a linha em vez de sair do botão.
  label: { flexShrink: 1 },
  pressed: { opacity: stateOpacity.pressed },
  disabled: { opacity: stateOpacity.disabled },
  hidden: { opacity: 0 },
});
