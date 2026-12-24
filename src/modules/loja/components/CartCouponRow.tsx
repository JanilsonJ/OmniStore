import React from 'react';
import { StyleSheet, View } from 'react-native';
import {
  BORDER_WIDTH,
  Button,
  Icon,
  IconButton,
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

  return (
    <View
      style={[
        styles.row,
        { backgroundColor: colors.surface, borderColor: colors.border },
      ]}
    >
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
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: space[2],
    paddingVertical: space[1],
    paddingLeft: space[3],
    paddingRight: space[1],
    borderWidth: BORDER_WIDTH,
    borderRadius: radius.lg,
  },
  // A base impede o texto de virar uma coluna de uma letra com fonte grande.
  texts: { flexGrow: 1, flexShrink: 1, flexBasis: space[12] * 3 },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 'auto',
  },
});
