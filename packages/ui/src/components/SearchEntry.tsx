import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Icon } from '../primitives/Icon';
import { Text } from '../primitives/Text';
import { useTheme } from '../theme/useTheme';
import { controlHeight, stateOpacity } from '../tokens/layout';
import { radius } from '../tokens/radius';
import { space } from '../tokens/spacing';

export type SearchEntryProps = {
  /** O que se busca, como "Buscar na Loja". */
  placeholder: string;
  /** Termo aplicado, mostrado no lugar do `placeholder`. */
  value?: string;
  onPress: () => void;
};

/** Parece um campo de busca, mas é um atalho para a tela de busca. */
export function SearchEntry({ placeholder, value, onPress }: SearchEntryProps) {
  const { colors } = useTheme();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={
        value ? `${placeholder}. Busca atual: ${value}` : placeholder
      }
      onPress={onPress}
      style={({ pressed }) => [
        styles.box,
        { backgroundColor: colors.muted },
        pressed && styles.pressed,
      ]}
    >
      <Icon name="search" color="textMuted" size="sm" />
      <View style={styles.text}>
        <Text color={value ? 'text' : 'textMuted'} numberOfLines={1}>
          {value || placeholder}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  box: {
    minHeight: controlHeight.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[2],
    paddingHorizontal: space[4],
    borderRadius: radius.lg,
  },
  text: { flex: 1 },
  pressed: { opacity: stateOpacity.pressed },
});
