import React from 'react';
import { Text } from 'react-native';
import ReactTestRenderer from 'react-test-renderer';
import { NavigationContainer } from '@react-navigation/native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { LojaModule } from '../src/modules/loja';
import type { LojaModuleProps } from '../src/shared/types/modules';

let tree: ReactTestRenderer.ReactTestRenderer;
const client = new QueryClient({
  defaultOptions: { queries: { retry: false } },
});

beforeEach(() => {
  jest.useFakeTimers();
  globalThis.fetch = jest.fn(async () => ({
    ok: true,
    json: async () => ({ products: [], total: 0, skip: 0, limit: 0 }),
  })) as unknown as typeof fetch;
});

afterEach(() => {
  ReactTestRenderer.act(() => tree.unmount());
  client.clear();
  jest.useRealTimers();
});

const app = (props: LojaModuleProps) => (
  <SafeAreaProvider
    initialMetrics={{
      frame: { x: 0, y: 0, width: 400, height: 800 },
      insets: { top: 0, left: 0, right: 0, bottom: 0 },
    }}
  >
    <QueryClientProvider client={client}>
      <NavigationContainer>
        <LojaModule {...props} />
      </NavigationContainer>
    </QueryClientProvider>
  </SafeAreaProvider>
);

async function render(props: LojaModuleProps) {
  await ReactTestRenderer.act(async () => {
    if (tree?.toJSON()) tree.update(app(props));
    else tree = ReactTestRenderer.create(app(props));
  });
  await ReactTestRenderer.act(async () => {
    await jest.advanceTimersByTimeAsync(100);
  });
}

const screenText = () =>
  tree.root
    .findAllByType(Text)
    .map(node => [node.props.children].flat().join(''))
    .join('\n');

test('cada atalho vale uma vez e parte do catálogo', async () => {
  const onRequestReceived = jest.fn();
  const onFocusModeChange = jest.fn();
  const base = { onRequestReceived, onFocusModeChange };

  await render({ ...base, request: { screen: 'cart' } });
  expect(screenText()).toContain('Seu carrinho está vazio');
  expect(onRequestReceived).toHaveBeenCalledTimes(1);

  // O host esquece o pedido: nada muda.
  await render(base);
  expect(screenText()).toContain('Seu carrinho está vazio');
  expect(onRequestReceived).toHaveBeenCalledTimes(1);

  // Com o carrinho aberto, o filtro volta ao catálogo em vez de empilhar.
  await render({
    ...base,
    request: { screen: 'catalog', category: 'laptops' },
  });
  expect(screenText()).toContain('Notebooks');
  expect(screenText()).not.toContain('Seu carrinho está vazio');
  expect(onFocusModeChange).toHaveBeenLastCalledWith(false);

  // Um pedido de um host mais novo é recusado, mas também é consumido.
  await render({
    ...base,
    request: { screen: 'wishlist' } as unknown as LojaModuleProps['request'],
  });
  expect(onRequestReceived).toHaveBeenCalledTimes(3);
});
