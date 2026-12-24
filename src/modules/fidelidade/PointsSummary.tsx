import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import { ErrorState, space, useDelayedFlag } from '@omnistore/ui';
import type { PointsSummaryProps } from '../../shared/types/modules';
import { LoyaltySkeleton } from './components/LoyaltySkeleton';
import { PointsCard } from './components/PointsCard';
import { useLoyaltyBalance } from './hooks/useLoyaltyBalance';
import { useCouponsQuery } from './hooks/useLoyaltyQuery';
import { balanceMessage } from './rules/points';

/**
 * Expose `omnistore_fidelidade/PointsSummary`. Usa as mesmas consultas e a mesma
 * store da aba Fidelidade: um resgate feito lá já aparece aqui.
 */
export function PointsSummary({ userId, onOpenCoupons }: PointsSummaryProps) {
  const { query, available, redeemedIds } = useLoyaltyBalance(userId);
  const coupons = useCouponsQuery().data ?? [];
  const focused = useIsFocused();
  const slow = useDelayedFlag(query.isPending);

  const renderBalance = () => {
    if (query.data) {
      return (
        <PointsCard
          available={available}
          message={balanceMessage(available, coupons, redeemedIds)}
          active={focused}
          onOpenCoupons={onOpenCoupons}
        />
      );
    }
    if (query.isError) {
      return (
        <ErrorState
          title="Não deu para carregar seus pontos"
          description="Confira a conexão com a internet."
          onRetry={() => query.refetch()}
        />
      );
    }
    return (
      // Invisível no primeiro segundo, mas já segurando o espaço.
      <View style={!slow && styles.invisible}>
        <LoyaltySkeleton label="Carregando o saldo" heights={[space[12] * 3]} />
      </View>
    );
  };

  return <View style={styles.block}>{renderBalance()}</View>;
}

const styles = StyleSheet.create({
  block: { paddingHorizontal: space[4] },
  invisible: { opacity: 0 },
});
