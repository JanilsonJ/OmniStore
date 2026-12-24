import React from 'react';
import { EmptyState, ErrorState, useDelayedFlag } from '@omnistore/ui';
import { CatalogSkeleton } from './CatalogSkeleton';

type Props = {
  status: 'pending' | 'error' | 'success';
  columns: number;
  itemWidth: number;
  onRetry: () => void;
  /** Presente quando há filtro que possa ter esvaziado a lista. */
  onClearFilters?: () => void;
};

/** O que ocupa o lugar da grade quando não há produtos para mostrar. */
export function CatalogPlaceholder({
  status,
  columns,
  itemWidth,
  onRetry,
  onClearFilters,
}: Props) {
  const slow = useDelayedFlag(status === 'pending');

  if (status === 'pending') {
    return slow ? (
      <CatalogSkeleton columns={columns} itemWidth={itemWidth} />
    ) : null;
  }

  if (status === 'error') {
    return (
      <ErrorState
        title="Não deu para carregar os produtos"
        description="Confira sua conexão. O carrinho continua salvo no aparelho."
        onRetry={onRetry}
      />
    );
  }

  return (
    <EmptyState
      icon="search"
      title="Nenhum produto encontrado"
      description={
        onClearFilters
          ? 'Tente outra busca ou remova os filtros.'
          : 'Não há produtos para mostrar agora.'
      }
      action={
        onClearFilters && {
          label: 'Limpar filtros',
          onPress: onClearFilters,
        }
      }
    />
  );
}
