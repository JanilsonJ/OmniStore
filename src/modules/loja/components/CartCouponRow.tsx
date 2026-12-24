import React from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import {
  BORDER_WIDTH,
  Button,
  Icon,
  IconButton,
  LARGE_FONT_SCALE,
  radius,
  space,
  Text,
  useTheme,
} from '@omnistore/ui';
import type { CartCoupon } from '../../../shared/types/coupon';
import { couponNote, CouponOutcome } from '../pricing/coupon';

type Props = {
  applied: CartCoupon;
  outcome: CouponOutcome;
  /** Sem ela, o "Trocar" não aparece. */
  onChange?: () => void;
  onRemove: () => void;
};

/** O cupom do carrinho: aplicado ou o motivo de ainda não valer. */
export function CartCouponRow({ applied, outcome, onChange, onRemove }: Props) {
  const { colors } = useTheme();
  const valid = outcome.status === 'applied';
  const note = couponNote(applied, outcome);
  // Com fonte grande, os botões descem em vez de espremer o texto.
  const stacked = useWindowDimensions().fontScale > LARGE_FONT_SCALE;

  return (
    <View
      style={[
        styles.row,
        stacked && styles.stacked,
        { backgroundColor: colors.surface, borderColor: colors.border },
      ]}
    >
      <View style={styles.summary}>
        <Icon name="ticket" color={valid ? 'sunText' : 'textMuted'} size="sm" />
        <View accessible accessibilityLiveRegion="polite" style={styles.texts}>
          <Text variant="label">
            Cupom {applied.code} {valid ? 'aplicado' : 'não aplicado'}
          </Text>
          {note && (
            <Text variant="caption" color="textMuted">
              {note}
            </Text>
          )}
        </View>
      </View>
      <View style={styles.actions}>
        {onChange && (
          <Button
            variant="ghost"
            size="sm"
            label="Trocar"
            accessibilityLabel="Trocar de cupom"
            onPress={onChange}
          />
        )}
        <IconButton
          icon="close"
          accessibilityLabel={`Remover o cupom ${applied.code}`}
          onPress={onRemove}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[2],
    paddingVertical: space[1],
    paddingLeft: space[3],
    paddingRight: space[1],
    borderWidth: BORDER_WIDTH,
    borderRadius: radius.lg,
  },
  stacked: { flexDirection: 'column', alignItems: 'stretch' },
  summary: {
    flexGrow: 1,
    flexShrink: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[2],
  },
  texts: { flex: 1 },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[2],
    marginLeft: 'auto',
  },
});
