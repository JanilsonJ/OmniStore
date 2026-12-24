import React from 'react';
import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import {
  Card,
  ErrorState,
  Skeleton,
  space,
  typography,
  useDelayedFlag,
} from '@omnistore/ui';
import type { RemoteViews } from '../federation/remoteViews';

// Espera e falha de cada bloco do Início, enquanto o código remoto não chega.

/**
 * O skeleton só aparece se a espera passar de 1 s, mas o espaço é reservado
 * desde o início, para o bloco de baixo não pular.
 */
function BlockLoading({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  const slow = useDelayedFlag(true);

  return (
    <View
      accessible
      accessibilityLabel={label}
      style={[styles.block, !slow && styles.invisible]}
    >
      {children}
    </View>
  );
}

function SummaryLoading() {
  return (
    <BlockLoading label="Carregando o saldo">
      <Skeleton height={space[12] * 3} />
    </BlockLoading>
  );
}

function ShelfLoading() {
  return (
    <BlockLoading label="Carregando as ofertas">
      <Skeleton height={space[12] + space[8]} />
      <Skeleton height={typography.title3.lineHeight} width="50%" />
      <Skeleton height={space[12] * 4} />
    </BlockLoading>
  );
}

function blockUnavailable(title: string, origin: string) {
  return function BlockUnavailable({ onRetry }: { onRetry: () => void }) {
    return (
      <View style={styles.block}>
        <Card>
          <ErrorState
            icon="plug"
            title={title}
            description={`Não foi possível carregar ${origin}. O restante do app continua funcionando.`}
            onRetry={onRetry}
          />
        </Card>
      </View>
    );
  };
}

export const summaryViews: RemoteViews = {
  Loading: SummaryLoading,
  Unavailable: blockUnavailable('Saldo indisponível agora', 'a Fidelidade'),
};

export const shelfViews: RemoteViews = {
  Loading: ShelfLoading,
  Unavailable: blockUnavailable('Ofertas indisponíveis agora', 'a Loja'),
};

const styles = StyleSheet.create({
  block: { paddingHorizontal: space[4], gap: space[3] },
  invisible: { opacity: 0 },
});
