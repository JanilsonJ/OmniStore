import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '../theme/useTheme';
import { badgeSize, BORDER_WIDTH } from '../tokens/layout';
import { radius } from '../tokens/radius';
import { space } from '../tokens/spacing';
import { COMPACT_FONT_SCALE_LIMIT } from '../tokens/typography';
import { Text } from './Text';

const MAX_SHOWN = 99;

/**
 * Contador sobre um ícone, posicionado no canto do pai. É decorativo para o
 * leitor de tela: o número vai no rótulo do controle que o contém.
 */
export function Badge({ count }: { count: number }) {
  const { colors } = useTheme();

  if (count <= 0) return null;

  return (
    <View
      style={[
        styles.badge,
        { backgroundColor: colors.danger, borderColor: colors.surface },
      ]}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      <Text
        variant="caption"
        color="onPrimary"
        maxFontSizeMultiplier={COMPACT_FONT_SCALE_LIMIT}
      >
        {count > MAX_SHOWN ? `${MAX_SHOWN}+` : count}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    position: 'absolute',
    top: -space[2],
    left: space[3],
    minWidth: badgeSize,
    minHeight: badgeSize,
    paddingHorizontal: space[1],
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: BORDER_WIDTH,
    borderRadius: radius.full,
  },
});
