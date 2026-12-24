import React from 'react';
import { Text as NativeText, TextProps as NativeTextProps } from 'react-native';
import { useTheme } from '../theme/useTheme';
import type { ColorToken } from '../tokens/colors';
import type { LayoutStyle } from '../tokens/layout';
import { TextVariant, typography } from '../tokens/typography';

export type TextProps = Omit<NativeTextProps, 'style'> & {
  variant?: TextVariant;
  /** Nome do token; o valor muda com o tema. */
  color?: ColorToken;
  style?: LayoutStyle;
  align?: 'center';
  /** Riscado, como um preço de tabela. */
  strikethrough?: boolean;
};

const struck = { textDecorationLine: 'line-through' } as const;

/** Texto na escala tipográfica do sistema. */
export function Text({
  variant = 'body',
  color = 'text',
  style,
  align,
  strikethrough = false,
  ...props
}: TextProps) {
  const { colors } = useTheme();

  return (
    <NativeText
      {...props}
      style={[
        typography[variant],
        { color: colors[color], textAlign: align },
        strikethrough && struck,
        style,
      ]}
    />
  );
}
