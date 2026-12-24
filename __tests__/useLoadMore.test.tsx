import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import { useLoadMore } from '../src/modules/loja/hooks/useLoadMore';

type Query = Parameters<typeof useLoadMore>[0];

const idle: Query = {
  hasNextPage: true,
  isFetching: false,
  isRefetching: false,
  isFetchNextPageError: false,
  isPlaceholderData: false,
  fetchNextPage: jest.fn(),
};

/** O hook com um estado de consulta que o teste vai trocando. */
function render(first: Query) {
  const reachEnd = { current: () => {} };
  function Probe({ query }: { query: Query }) {
    reachEnd.current = useLoadMore(query);
    return null;
  }
  let tree!: ReactTestRenderer.ReactTestRenderer;
  ReactTestRenderer.act(() => {
    tree = ReactTestRenderer.create(<Probe query={first} />);
  });

  return {
    reachEnd: () => reachEnd.current(),
    update: (query: Query) =>
      ReactTestRenderer.act(() => tree.update(<Probe query={query} />)),
  };
}

test('um fim alcançado durante uma atualização busca a página depois dela', () => {
  const fetchNextPage = jest.fn();
  const refetching = {
    ...idle,
    fetchNextPage,
    isFetching: true,
    isRefetching: true,
  };
  const list = render(refetching);

  list.reachEnd();
  expect(fetchNextPage).not.toHaveBeenCalled();

  list.update({ ...idle, fetchNextPage });
  expect(fetchNextPage).toHaveBeenCalledTimes(1);
});

test('não repete a busca por conta própria quando a próxima página chega', () => {
  const fetchNextPage = jest.fn();
  const list = render({ ...idle, fetchNextPage });

  list.reachEnd();
  list.update({ ...idle, fetchNextPage, isFetching: true });
  list.update({ ...idle, fetchNextPage });

  expect(fetchNextPage).toHaveBeenCalledTimes(1);
});

test('o fim da lista anterior não carrega páginas da nova', () => {
  const fetchNextPage = jest.fn();
  const switching = {
    ...idle,
    fetchNextPage,
    isFetching: true,
    isRefetching: true,
    isPlaceholderData: true,
  };
  const list = render(switching);

  list.reachEnd();
  list.update({ ...idle, fetchNextPage });

  expect(fetchNextPage).not.toHaveBeenCalled();
});
