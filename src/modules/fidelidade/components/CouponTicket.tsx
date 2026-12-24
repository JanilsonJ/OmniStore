import React from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, Keyframe } from 'react-native-reanimated';
import {
  BORDER_WIDTH,
  Button,
  Card,
  easing,
  Icon,
  motion,
  radius,
  space,
  stamp,
  Text,
  useReducedMotion,
  useTheme,
} from '@omnistore/ui';
import { formatPoints } from '../rules/points';
import type { Coupon } from '../types/loyalty';

// Espera o painel de confirmação sair para o selo ser visto assentando.
const STAMP = new Keyframe({
  from: {
    opacity: 0,
    transform: [{ scale: stamp.scale }, { rotate: stamp.tilt }],
  },
  to: {
    opacity: 1,
    transform: [{ scale: 1 }, { rotate: '0deg' }],
    easing: Easing.bezier(...easing.enter),
  },
})
  .duration(motion.celebrate)
  .delay(motion.fast);

type Props = {
  coupon: Coupon;
  redeemed: boolean;
  /** Pontos que faltam para o resgate; zero quando o saldo dá. */
  missing?: number;
  /** Acabou de ser resgatado: o selo assenta. */
  stamped?: boolean;
  onRedeem?: () => void;
  /** Sem ela (host sem o contrato), o "Usar na Loja" não aparece. */
  onUse?: () => void;
};

/** Cupom em três estados: disponível, resgatado (com código) e sem saldo. */
export function CouponTicket({
  coupon,
  redeemed,
  missing = 0,
  stamped = false,
  onRedeem,
  onUse,
}: Props) {
  const { colors } = useTheme();
  const reduced = useReducedMotion();
  const notch = [
    styles.notch,
    { backgroundColor: colors.bg, borderColor: colors.border },
  ];

  return (
    <Card>
      <View accessible style={styles.head}>
        <View style={[styles.icon, { backgroundColor: colors.sunSoft }]}>
          <Icon name="ticket" color="sunText" />
        </View>
        <View style={styles.texts}>
          <Text variant="label">{coupon.title}</Text>
          <Text variant="caption" color="textMuted">
            {coupon.description}
          </Text>
        </View>
      </View>

      <View style={styles.tear}>
        {/* O Android só traceja bordas inteiras: a caixa de cima recorta uma. */}
        <View style={styles.dashClip}>
          <View style={[styles.dash, { borderColor: colors.border }]} />
        </View>
        <View style={[notch, styles.notchLeft]} />
        <View style={[notch, styles.notchRight]} />
      </View>

      <View style={styles.foot}>
        {redeemed ? (
          <>
            <Animated.View
              accessible
              entering={stamped && !reduced ? STAMP : undefined}
              style={styles.status}
            >
              <Text variant="caption" color="success">
                Resgatado · código
              </Text>
              <Text variant="title3">{coupon.code}</Text>
            </Animated.View>
            {onUse && (
              <Button
                variant="secondary"
                label="Usar na Loja"
                trailing="next"
                accessibilityLabel={`Usar ${coupon.code} na Loja`}
                onPress={onUse}
              />
            )}
          </>
        ) : (
          <>
            <View accessible style={styles.status}>
              <Text variant="title3">
                {formatPoints(coupon.pointsCost)} pts
              </Text>
              <Text variant="caption" color="textMuted">
                {missing > 0
                  ? `Faltam ${formatPoints(missing)} pts`
                  : 'Código aparece após o resgate'}
              </Text>
            </View>
            {onRedeem && (
              <Button
                label="Resgatar"
                accessibilityLabel={`Resgatar ${coupon.title}`}
                disabled={missing > 0}
                onPress={onRedeem}
              />
            )}
          </>
        )}
      </View>
    </Card>
  );
}

const NOTCH = space[4];

const styles = StyleSheet.create({
  head: { flexDirection: 'row', gap: space[3], padding: space[3] },
  icon: {
    width: space[12],
    height: space[12],
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.md,
  },
  texts: { flex: 1, gap: space[1] },
  tear: { height: NOTCH, justifyContent: 'center' },
  dashClip: {
    height: BORDER_WIDTH,
    marginHorizontal: space[3],
    overflow: 'hidden',
  },
  dash: {
    height: BORDER_WIDTH * 4,
    borderWidth: BORDER_WIDTH,
    borderStyle: 'dashed',
  },
  notch: {
    position: 'absolute',
    width: NOTCH,
    height: NOTCH,
    borderWidth: BORDER_WIDTH,
    borderRadius: radius.full,
  },
  // Metade para fora: o cartão recorta, e sobra o picote.
  notchLeft: { left: -NOTCH / 2 },
  notchRight: { right: -NOTCH / 2 },
  foot: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: space[2],
    paddingHorizontal: space[3],
    paddingBottom: space[3],
  },
  status: { flexShrink: 1 },
});
