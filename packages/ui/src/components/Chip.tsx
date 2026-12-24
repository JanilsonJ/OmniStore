import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Icon } from '../primitives/Icon';
import type { IconName } from '../primitives/iconDrawings';
import { Text } from '../primitives/Text';
import { useTheme } from '../theme/useTheme';
import {
  BORDER_WIDTH,
  controlHeight,
  MIN_TOUCH_TARGET,
  stateOpacity,
} from '../tokens/layout';
import { radius } from '../tokens/radius';
import { space } from '../tokens/spacing';

export type ChipProps = {
  label: string;
  onPress: () => void;
  selected?: boolean;
  leading?: IconName;
  /** Mostra o X: o toque remove o que o chip representa. */
  removable?: boolean;
  /** Por padrão, o próprio `label`; obrigatório na prática se `removable`. */
  accessibilityLabel?: string;
};

/** Opção compacta: filtro, categoria ou filtro ativo que se remove. */
export function Chip({
  label,
  onPress,
  selected = false,
  leading,
  removable = false,
  accessibilityLabel = label,
}: ChipProps) {
  const { colors } = useTheme();
  const content = selected ? 'onInverse' : 'text';

  return (
    // O alvo de 48 fica por fora da pílula de 40.
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ selected }}
      onPress={onPress}
      style={({ pressed }) => [styles.target, pressed && styles.pressed]}
    >
      <View
        style={[
          styles.pill,
          {
            backgroundColor: selected ? colors.inverse : colors.surface,
            borderColor: selected ? colors.inverse : colors.border,
          },
        ]}
      >
        {leading && <Icon name={leading} color={content} size="sm" />}
        <Text variant="label" color={content}>
          {label}
        </Text>
        {removable && <Icon name="close" color={content} size="sm" />}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  target: { minHeight: MIN_TOUCH_TARGET, justifyContent: 'center' },
  pill: {
    minHeight: controlHeight.sm,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: space[2],
    paddingHorizontal: space[4],
    borderWidth: BORDER_WIDTH,
    borderRadius: radius.full,
  },
  pressed: { opacity: stateOpacity.pressed },
});
