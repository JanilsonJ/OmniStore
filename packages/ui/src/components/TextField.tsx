import React, { Ref, useId, useState } from 'react';
import {
  StyleSheet,
  TextInput,
  TextInputInstance,
  TextInputProps,
  View,
} from 'react-native';
import Animated from 'react-native-reanimated';
import { useShake } from '../motion/useShake';
import { Icon } from '../primitives/Icon';
import { Text } from '../primitives/Text';
import { useTheme } from '../theme/useTheme';
import { BORDER_WIDTH, controlHeight, LayoutStyle } from '../tokens/layout';
import { radius } from '../tokens/radius';
import { space } from '../tokens/spacing';
import { fontFamily, typography } from '../tokens/typography';
import { IconButton } from './IconButton';

export type TextFieldProps = Pick<
  TextInputProps,
  | 'autoCapitalize'
  | 'autoComplete'
  | 'autoCorrect'
  | 'keyboardType'
  | 'returnKeyType'
  | 'submitBehavior'
  | 'onSubmitEditing'
> & {
  /** Sempre visível; também é o nome do campo para o leitor de tela. */
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  /** Diz como resolver. Substitui a ajuda e é anunciado. */
  error?: string;
  helper?: string;
  /** Oculta o que é digitado e mostra o botão de revelar. */
  secure?: boolean;
  /** Incrementar a cada envio recusado, para repetir o tremor. */
  attempt?: number;
  /**
   * Para levar o foco ao próximo campo ou ao primeiro com erro. Passe uma ref
   * estável: trocar o callback a cada render faz o campo perder o foco.
   */
  ref?: Ref<TextInputInstance>;
  style?: LayoutStyle;
  testID?: string;
};

/** Campo de texto com rótulo, ajuda e erro. */
export function TextField({
  label,
  error,
  helper,
  secure = false,
  attempt = 0,
  ref,
  style,
  ...input
}: TextFieldProps) {
  const { colors } = useTheme();
  const labelId = useId();
  const [focused, setFocused] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const shakeStyle = useShake(error, attempt);

  const stateColor = error ? 'danger' : focused ? 'primary' : undefined;
  const borderColor = colors[stateColor ?? 'borderStrong'];
  // Anel em vez de borda mais grossa: o conteúdo não se desloca.
  const boxShadow = stateColor ? `0 0 0 1px ${borderColor}` : 'none';

  return (
    <View style={style}>
      <Text variant="label" nativeID={labelId} style={styles.label}>
        {label}
      </Text>
      <Animated.View
        style={[
          styles.box,
          { backgroundColor: colors.surface, borderColor, boxShadow },
          shakeStyle,
        ]}
      >
        <TextInput
          {...input}
          ref={ref}
          // Rótulo visível em vez de accessibilityLabel: num campo do Android,
          // este esconderia do TalkBack o texto digitado.
          accessibilityLabelledBy={labelId}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          secureTextEntry={secure && !revealed}
          cursorColor={colors.primary}
          selectionHandleColor={colors.primary}
          underlineColorAndroid="transparent"
          style={[styles.input, { color: colors.text }]}
        />
        {secure && (
          <IconButton
            icon="eye"
            accessibilityLabel={revealed ? 'Ocultar senha' : 'Mostrar senha'}
            onPress={() => setRevealed(current => !current)}
          />
        )}
      </Animated.View>
      {/* Fica montada: o Android só anuncia mudanças numa região já existente. */}
      <View accessibilityLiveRegion="polite" collapsable={false}>
        {error && (
          <View style={styles.message}>
            <Icon name="alert" color="danger" size="sm" />
            <View style={styles.messageText}>
              <Text variant="caption" color="danger">
                {error}
              </Text>
            </View>
          </View>
        )}
      </View>
      {!error && helper && (
        <Text variant="caption" color="textMuted" style={styles.helper}>
          {helper}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  label: { marginBottom: space[2] },
  box: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: BORDER_WIDTH,
    borderRadius: radius.md,
  },
  // Sem lineHeight: no Android ele desalinha o texto dentro do campo.
  input: {
    flex: 1,
    minHeight: controlHeight.md,
    paddingHorizontal: space[4],
    paddingVertical: space[2],
    fontFamily,
    fontSize: typography.body.fontSize,
    fontWeight: typography.body.fontWeight,
  },
  message: { flexDirection: 'row', gap: space[1], marginTop: space[1] },
  messageText: { flex: 1, justifyContent: 'center' },
  helper: { marginTop: space[1] },
});
