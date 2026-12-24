import React from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import {
  BottomSheet,
  Button,
  Card,
  LARGE_FONT_SCALE,
  space,
  Text,
} from '@omnistore/ui';
import { formatPoints } from '../rules/points';
import type { Coupon } from '../types/loyalty';

export type RedeemRequest = {
  coupon: Coupon;
  /** Saldo na hora da abertura: não muda enquanto o painel sai. */
  balance: number;
  open: boolean;
};

type Props = RedeemRequest & {
  onClose: () => void;
  onConfirm: () => void;
};

function Line({ label, value }: { label: string; value: string }) {
  return (
    <View accessible style={styles.line}>
      <Text variant="caption" color="textMuted">
        {label}
      </Text>
      <Text variant="caption" color="textMuted">
        {value}
      </Text>
    </View>
  );
}

/** Confirmação do resgate: quanto custa e quanto sobra. */
export function RedeemSheet({
  coupon,
  balance,
  open,
  onClose,
  onConfirm,
}: Props) {
  const stacked = useWindowDimensions().fontScale > LARGE_FONT_SCALE;
  const action = stacked ? undefined : styles.action;

  return (
    <BottomSheet
      visible={open}
      title="Resgatar cupom?"
      onClose={onClose}
      footer={
        <View style={[styles.actions, !stacked && styles.sideBySide]}>
          <Button
            label="Cancelar"
            variant="outline"
            onPress={onClose}
            style={action}
          />
          <Button label="Resgatar" onPress={onConfirm} style={action} />
        </View>
      }
    >
      <View style={styles.content}>
        <Text color="textMuted">
          {coupon.title} por {formatPoints(coupon.pointsCost)} pts. O resgate
          não pode ser desfeito.
        </Text>
        <Card>
          <View style={styles.summary}>
            <Line label="Saldo atual" value={`${formatPoints(balance)} pts`} />
            <Line
              label="Este resgate"
              value={`− ${formatPoints(coupon.pointsCost)} pts`}
            />
            <View accessible style={styles.line}>
              <Text variant="title3">Saldo depois</Text>
              <Text variant="title2">
                {formatPoints(balance - coupon.pointsCost)} pts
              </Text>
            </View>
          </View>
        </Card>
      </View>
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  content: { gap: space[3] },
  summary: { padding: space[3], gap: space[1] },
  line: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    columnGap: space[2],
  },
  actions: { gap: space[2] },
  sideBySide: { flexDirection: 'row' },
  action: { flex: 1 },
});
