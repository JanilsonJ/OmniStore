import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Badge } from '../primitives/Badge';
import { Icon } from '../primitives/Icon';
import type { IconName } from '../primitives/iconDrawings';
import { MIN_TOUCH_TARGET, stateOpacity } from '../tokens/layout';

export type IconButtonProps = {
  icon: IconName;
  /** Obrigatório: sem texto visível, é o que o leitor de tela anuncia. */
  accessibilityLabel: string;
  onPress: () => void;
  /** Contador no canto; inclua o número também no rótulo. */
  badge?: number;
  testID?: string;
};

/** Botão só de ícone, com alvo de 48 dp. */
export function IconButton({
  icon,
  accessibilityLabel,
  onPress,
  badge = 0,
  testID,
}: IconButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      onPress={onPress}
      style={({ pressed }) => [styles.target, pressed && styles.pressed]}
      testID={testID}
    >
      <View>
        <Icon name={icon} />
        <Badge count={badge} />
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
  pressed: { opacity: stateOpacity.pressed },
});
