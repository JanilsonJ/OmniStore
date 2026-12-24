import React, { Ref } from 'react';
import { StyleSheet, TextInput, TextInputInstance, View } from 'react-native';
import { Icon } from '../primitives/Icon';
import { useTheme } from '../theme/useTheme';
import { BORDER_WIDTH, controlHeight, LayoutStyle } from '../tokens/layout';
import { radius } from '../tokens/radius';
import { space } from '../tokens/spacing';
import { fontFamily, typography } from '../tokens/typography';
import { Button } from './Button';
import { IconButton } from './IconButton';

export type SearchBarProps = {
  value: string;
  onChangeText: (value: string) => void;
  /** Botão "Buscar" ou a tecla de busca do teclado. */
  onSubmit: (value: string) => void;
  /**
   * Também é o que o leitor de tela anuncia no campo vazio. Sem
   * `accessibilityLabel`: no Android ele esconderia o texto digitado.
   */
  placeholder: string;
  /** Para focar o campo quando a tela terminar de entrar. */
  ref?: Ref<TextInputInstance>;
  style?: LayoutStyle;
};

/** Campo de busca com limpar e botão explícito de buscar. */
export function SearchBar({
  value,
  onChangeText,
  onSubmit,
  placeholder,
  ref,
  style,
}: SearchBarProps) {
  const { colors } = useTheme();

  return (
    <View
      style={[
        styles.box,
        { backgroundColor: colors.surface, borderColor: colors.primary },
        style,
      ]}
    >
      <Icon name="search" color="textMuted" size="sm" />
      <TextInput
        ref={ref}
        value={value}
        onChangeText={onChangeText}
        onSubmitEditing={() => onSubmit(value)}
        returnKeyType="search"
        autoCorrect={false}
        autoCapitalize="none"
        placeholder={placeholder}
        placeholderTextColor={colors.textMuted}
        cursorColor={colors.primary}
        selectionHandleColor={colors.primary}
        underlineColorAndroid="transparent"
        style={[styles.input, { color: colors.text }]}
      />
      {value !== '' && (
        <IconButton
          icon="close"
          accessibilityLabel="Limpar busca"
          onPress={() => onChangeText('')}
        />
      )}
      <Button label="Buscar" size="sm" onPress={() => onSubmit(value)} />
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[1],
    paddingLeft: space[3],
    paddingRight: space[1],
    borderWidth: BORDER_WIDTH,
    borderRadius: radius.lg,
  },
  // Sem lineHeight: no Android ele desalinha o texto dentro do campo.
  input: {
    flex: 1,
    minHeight: controlHeight.md,
    paddingHorizontal: space[1],
    paddingVertical: space[2],
    fontFamily,
    fontSize: typography.body.fontSize,
    fontWeight: typography.body.fontWeight,
  },
});
