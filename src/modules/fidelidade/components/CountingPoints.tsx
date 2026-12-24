import React from 'react';
import { Text, TextProps } from '@omnistore/ui';
import { useCountingPoints } from '../hooks/useCountingPoints';
import { formatPoints } from '../rules/points';

type Props = Omit<TextProps, 'children'> & {
  value: number;
  /** `false` com a tela coberta, para a contagem esperar. */
  active?: boolean;
  suffix?: string;
};

/**
 * O saldo contando até o novo valor. A contagem atualiza o estado a cada
 * quadro na thread JavaScript: isolada aqui, só o número renderiza de novo.
 */
export function CountingPoints({ value, active, suffix, ...text }: Props) {
  const shown = useCountingPoints(value, active);

  return (
    <Text {...text}>
      {formatPoints(shown)}
      {suffix}
    </Text>
  );
}
