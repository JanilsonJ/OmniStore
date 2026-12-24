import { useEffect, useRef } from 'react';

type PagedQuery = {
  hasNextPage: boolean;
  isFetching: boolean;
  /** Atualizando o que já está na tela, e não buscando a próxima página. */
  isRefetching: boolean;
  isFetchNextPageError: boolean;
  isPlaceholderData: boolean;
  fetchNextPage: () => void;
};

/**
 * O `onEndReached` da lista. A FlatList não avisa de novo enquanto o conteúdo
 * não muda de tamanho: um fim alcançado durante uma atualização precisa ser
 * lembrado, senão a paginação para ali.
 */
export function useLoadMore(query: PagedQuery) {
  const {
    hasNextPage,
    isFetching,
    isRefetching,
    isFetchNextPageError,
    isPlaceholderData,
    fetchNextPage,
  } = query;
  const pending = useRef(false);
  // Depois de uma falha, só o botão do rodapé tenta de novo. As páginas da
  // lista anterior não continuam: espere a primeira da nova.
  const ready =
    hasNextPage && !isFetching && !isFetchNextPageError && !isPlaceholderData;

  useEffect(() => {
    // Outra lista: o fim alcançado era o da anterior.
    if (isPlaceholderData) pending.current = false;
    if (isFetching || !pending.current) return;

    pending.current = false;
    if (ready) fetchNextPage();
  }, [isFetching, isPlaceholderData, ready, fetchNextPage]);

  return () => {
    if (isRefetching && !isPlaceholderData) pending.current = true;
    else if (ready) fetchNextPage();
  };
}
