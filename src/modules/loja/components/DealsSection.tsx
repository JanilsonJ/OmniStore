import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import {
  Button,
  EmptyState,
  ErrorState,
  Skeleton,
  space,
  Text,
  useDelayedFlag,
} from '@omnistore/ui';
import { useDealsQuery } from '../hooks/useDealsQuery';
import { DEAL_CARD_WIDTH, DealCard } from './DealCard';

const SKELETONS = 3;

type Props = {
  onOpenProduct: (productId: number) => void;
  onSeeAll: () => void;
};

/** "Maiores descontos", com a própria espera, vazio e falha de rede. */
export function DealsSection({ onOpenProduct, onSeeAll }: Props) {
  const { data, isPending, isError, refetch } = useDealsQuery();
  const slow = useDelayedFlag(isPending);

  const renderDeals = () => {
    if (isPending) {
      return (
        <View
          accessible
          accessibilityLabel="Carregando as ofertas"
          // Invisível no primeiro segundo, mas já segurando o espaço.
          style={[styles.row, styles.clip, !slow && styles.invisible]}
        >
          {Array.from({ length: SKELETONS }, (_, index) => (
            <Skeleton
              key={index}
              width={DEAL_CARD_WIDTH}
              height={space[12] * 4}
            />
          ))}
        </View>
      );
    }
    if (isError && !data) {
      return (
        <ErrorState
          title="Não deu para carregar as ofertas"
          description="Confira a conexão com a internet."
          onRetry={() => refetch()}
        />
      );
    }
    if (data.length === 0) {
      return (
        <EmptyState
          icon="bag"
          title="Sem ofertas agora"
          description="O catálogo completo continua na Loja."
        />
      );
    }
    return (
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.row}
      >
        {data.map(product => (
          <DealCard
            key={product.id}
            product={product}
            onPress={() => onOpenProduct(product.id)}
          />
        ))}
      </ScrollView>
    );
  };

  return (
    <View style={styles.section}>
      <View style={styles.header}>
        <Text variant="title3" accessibilityRole="header">
          Maiores descontos
        </Text>
        <Button
          variant="ghost"
          size="sm"
          label="Ver todos"
          accessibilityLabel="Ver todos os produtos"
          onPress={onSeeAll}
        />
      </View>
      {renderDeals()}
    </View>
  );
}

const styles = StyleSheet.create({
  section: { gap: space[1] },
  header: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    columnGap: space[2],
    paddingLeft: space[4],
    paddingRight: space[1],
  },
  row: { flexDirection: 'row', gap: space[2], paddingHorizontal: space[4] },
  clip: { overflow: 'hidden' },
  invisible: { opacity: 0 },
});
