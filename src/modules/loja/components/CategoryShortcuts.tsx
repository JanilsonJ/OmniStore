import React from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';
import {
  BORDER_WIDTH,
  Icon,
  radius,
  space,
  stateOpacity,
  Text,
  useTheme,
} from '@omnistore/ui';
import { SHORTCUT_CATEGORIES } from '../catalog/categories';

/** As categorias com ícone, como atalhos do Início. */
export function CategoryShortcuts({
  onSelect,
}: {
  onSelect: (category: string) => void;
}) {
  const { colors } = useTheme();
  const { fontScale } = useWindowDimensions();
  // Acompanha a fonte, para o rótulo não quebrar no meio da palavra.
  const minWidth = (space[12] + space[3]) * fontScale;
  // Com fonte aumentada os rótulos ocupam o atalho inteiro e se encostariam.
  const gap = fontScale > 1 ? space[3] : space[1];

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={[styles.row, { gap }]}
    >
      {SHORTCUT_CATEGORIES.map(({ slug, label, icon }) => (
        <Pressable
          key={slug}
          accessibilityRole="button"
          accessibilityLabel={label}
          onPress={() => onSelect(slug)}
          style={({ pressed }) => [
            styles.shortcut,
            { minWidth },
            pressed && styles.pressed,
          ]}
        >
          <View
            style={[
              styles.icon,
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
              },
            ]}
          >
            <Icon name={icon} color="primary" />
          </View>
          <Text variant="caption" align="center" numberOfLines={2}>
            {label}
          </Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: { flexGrow: 1, paddingHorizontal: space[4] },
  // Divide a largura quando sobra; com pouca largura, a linha rola.
  shortcut: {
    flexGrow: 1,
    flexBasis: 0,
    alignItems: 'center',
    gap: space[1],
  },
  icon: {
    width: space[12] + space[2],
    height: space[12] + space[2],
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: BORDER_WIDTH,
    borderRadius: radius.xl,
  },
  pressed: { opacity: stateOpacity.pressed },
});
