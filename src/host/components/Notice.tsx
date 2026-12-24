import React from 'react';
import { StyleSheet, View } from 'react-native';
import {
  ColorToken,
  Icon,
  IconName,
  radius,
  space,
  Text,
  useTheme,
} from '@omnistore/ui';

type Tone = 'info' | 'success' | 'danger';

const TONES: Record<
  Tone,
  { icon: IconName; background: ColorToken; content: ColorToken }
> = {
  info: { icon: 'info', background: 'primarySoft', content: 'onPrimarySoft' },
  success: { icon: 'check', background: 'successSoft', content: 'success' },
  danger: { icon: 'alert', background: 'dangerSoft', content: 'danger' },
};

type Props = {
  tone: Tone;
  /** Sem mensagem, não aparece; quando surge, é anunciada. */
  message?: string;
};

/** Aviso dentro do formulário, sobre o envio como um todo. */
export function Notice({ tone, message }: Props) {
  const { colors } = useTheme();
  const { icon, background, content } = TONES[tone];

  return (
    // Fica montada: o Android só anuncia mudanças numa região já existente.
    <View accessibilityLiveRegion="polite" collapsable={false}>
      {message && (
        <View style={[styles.box, { backgroundColor: colors[background] }]}>
          <Icon name={icon} color={content} size="sm" />
          <View style={styles.text}>
            <Text variant="caption" color={content}>
              {message}
            </Text>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    flexDirection: 'row',
    gap: space[2],
    marginTop: space[4],
    padding: space[3],
    borderRadius: radius.md,
  },
  text: { flex: 1 },
});
