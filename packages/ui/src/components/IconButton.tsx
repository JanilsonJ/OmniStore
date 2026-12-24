import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Badge } from '../primitives/Badge';
import { Icon } from '../primitives/Icon';
import type { IconName } from '../primitives/iconDrawings';
import { useTheme } from '../theme/useTheme';
import { elevation } from '../tokens/elevation';
import {
  controlHeight,
  MIN_TOUCH_TARGET,
  stateOpacity,
} from '../tokens/layout';
import { radius } from '../tokens/radius';

export type IconButtonProps = {
  icon: IconName;
  /** Obrigatório: sem texto visível, é o que o leitor de tela anuncia. */
  accessibilityLabel: string;
  onPress: () => void;
  /** Contador no canto; inclua o número também no rótulo. */
  badge?: number;
  /** Repassado ao contador: cada valor novo o faz pulsar. */
  badgePulse?: number;
  /**
   * `filled` é um círculo em `primary`, para a ação principal de um cartão;
   * `floating` é um círculo em `surface`, para botões sobre uma imagem.
   */
  variant?: 'plain' | 'filled' | 'floating';
  testID?: string;
};

/** Botão só de ícone, com alvo de 48 dp. */
export function IconButton({
  icon,
  accessibilityLabel,
  onPress,
  badge = 0,
  badgePulse,
  variant = 'plain',
  testID,
}: IconButtonProps) {
  const { colors } = useTheme();
  const filled = variant === 'filled';

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      onPress={onPress}
      style={({ pressed }) => [styles.target, pressed && styles.pressed]}
      testID={testID}
    >
      <View
        style={[
          filled && [styles.circle, { backgroundColor: colors.primary }],
          variant === 'floating' && [
            styles.circle,
            styles.floating,
            { backgroundColor: colors.surface },
          ],
        ]}
      >
        {/* O contador se posiciona pelo ícone, com ou sem círculo em volta. */}
        <View>
          <Icon name={icon} color={filled ? 'onPrimary' : 'text'} />
          <Badge count={badge} pulseKey={badgePulse} />
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  target: {
    width: MIN_TOUCH_TARGET,
    height: MIN_TOUCH_TARGET,
    alignItems: 'center',
    justifyContent: 'center',
  },
  circle: {
    width: controlHeight.sm,
    height: controlHeight.sm,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.full,
  },
  floating: { boxShadow: elevation.e1 },
  pressed: { opacity: stateOpacity.pressed },
});
