import React from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import {
  Button,
  decorationOpacity,
  LARGE_FONT_SCALE,
  radius,
  space,
  Text,
  useTheme,
} from '@omnistore/ui';
import { formatPoints } from '../rules/points';
import { CountingPoints } from './CountingPoints';

type Props = {
  available: number;
  /** Sem ele, o cartão é o resumo compacto do Início. */
  history?: { earned: number; spent: number };
  message?: string;
  /** `false` com a tela coberta, para a contagem esperar. */
  active: boolean;
  onOpenCoupons: () => void;
};

/** Cartão de saldo, com o atalho para os cupons. */
export function PointsCard({
  available,
  history,
  message,
  active,
  onOpenCoupons,
}: Props) {
  const { colors } = useTheme();
  // Com fonte grande, a frase ao lado do botão vira uma palavra por linha.
  const stacked = useWindowDimensions().fontScale > LARGE_FONT_SCALE;

  return (
    <View style={[styles.card, { backgroundColor: colors.hero }]}>
      <View
        pointerEvents="none"
        style={[styles.ring, { borderColor: colors.sun }]}
      />
      {/* O TalkBack ouve o saldo final, e não os números da contagem. */}
      <View
        accessible
        accessibilityLabel={`Saldo disponível: ${formatPoints(
          available,
        )} pontos`}
      >
        <Text variant="label" color="onHeroMuted">
          Saldo disponível
        </Text>
        <View style={styles.balance}>
          {/* Em 360 dp e fonte 2,0, o número encolhe em vez de partir. */}
          <CountingPoints
            value={available}
            active={active}
            variant="display"
            color="onHero"
            numberOfLines={1}
            adjustsFontSizeToFit
          />
          <Text variant="title3" color="sun">
            pts
          </Text>
        </View>
      </View>
      {history && (
        <View style={styles.row}>
          <Text variant="caption" color="onHeroMuted">
            Acumulados {formatPoints(history.earned)}
          </Text>
          <Text variant="caption" color="onHeroMuted">
            Usados {formatPoints(history.spent)}
          </Text>
        </View>
      )}
      <View style={[styles.row, styles.footer, stacked && styles.stacked]}>
        <View style={styles.message}>
          {message && (
            <Text variant="label" color="onHero">
              {message}
            </Text>
          )}
        </View>
        <Button tone="loyalty" label="Ver cupons" onPress={onOpenCoupons} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: space[4],
    gap: space[2],
    borderRadius: radius.xl,
    overflow: 'hidden',
  },
  ring: {
    position: 'absolute',
    top: -space[12],
    right: -space[8],
    width: space[12] * 3,
    height: space[12] * 3,
    borderWidth: space[5],
    borderRadius: radius.full,
    opacity: decorationOpacity,
  },
  balance: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'baseline',
    columnGap: space[2],
  },
  row: { flexDirection: 'row', flexWrap: 'wrap', columnGap: space[4] },
  footer: {
    alignItems: 'center',
    justifyContent: 'space-between',
    rowGap: space[2],
    marginTop: space[2],
  },
  stacked: {
    flexDirection: 'column',
    flexWrap: 'nowrap',
    alignItems: 'flex-start',
  },
  message: { flexGrow: 1, flexShrink: 1 },
});
