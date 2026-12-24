import React from 'react';
import { StyleSheet, View } from 'react-native';
import { space, Text } from '@omnistore/ui';
import { formatMoney } from '../../../shared/utils/money';
import type { OrderTotals } from '../pricing/price';

/** Subtotal e total, no carrinho e na revisão. */
export function OrderSummary({ subtotal, total }: OrderTotals) {
  return (
    <View style={styles.summary}>
      <View accessible style={styles.row}>
        <Text variant="caption" color="textMuted">
          Subtotal
        </Text>
        <Text variant="caption" color="textMuted">
          {formatMoney(subtotal)}
        </Text>
      </View>
      {/* A linha do cupom (Fase 5) entra aqui. */}
      <View accessible style={styles.row}>
        <Text variant="title3">Total</Text>
        <Text variant="title2">{formatMoney(total)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  summary: { gap: space[1] },
  // Com fonte grande o valor desce em vez de ser cortado.
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    columnGap: space[2],
  },
});
