/**
 * O Início em modo federado: o `host-domains` real, com o download trocado por
 * uma função que pode falhar. Os módulos "remotos" são os do repositório.
 */
import React from 'react';
import { Text } from 'react-native';
import ReactTestRenderer from 'react-test-renderer';
import { NavigationContainer } from '@react-navigation/native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { loadRemoteModule } from '../src/host/federation/loadRemoteModule';
import { MainTabNavigator } from '../src/host/navigation/MainTabNavigator';
import { useAuthStore } from '../src/host/store/useAuthStore';
import { useCartStore } from '../src/modules/loja/store/useCartStore';
import type { Product } from '../src/modules/loja/types/product';

jest.mock('host-domains', () =>
  jest.requireActual('../src/host/domains/federated'),
);
jest.mock('../src/host/federation/loadRemoteModule', () => ({
  loadRemoteModule: jest.fn(),
  getRemoteStatus: () => undefined,
}));

const REMOTES: Record<string, () => unknown> = {
  'omnistore_loja/Module': () => require('../src/modules/loja'),
  'omnistore_loja/HomeShelf': () => require('../src/modules/loja/HomeShelf'),
  'omnistore_fidelidade/Module': () => require('../src/modules/fidelidade'),
  'omnistore_fidelidade/PointsSummary': () =>
    require('../src/modules/fidelidade/PointsSummary'),
};

const product: Product = {
  id: 7,
  title: 'Bolsa de teste',
  description: 'Descrição da bolsa',
  price: 100,
  discountPercentage: 10,
  rating: 4,
  stock: 3,
  category: 'womens-bags',
  thumbnail: 'https://example.com/bolsa.png',
  images: [],
};

const down = new Set<string>();
let tree: ReactTestRenderer.ReactTestRenderer;
let client: QueryClient;

beforeEach(() => {
  jest.useFakeTimers();
  jest.spyOn(console, 'error').mockImplementation(() => {});
  jest.spyOn(console, 'warn').mockImplementation(() => {});
  jest.mocked(loadRemoteModule).mockImplementation(async id => {
    if (down.has(id)) throw new Error('servidor fora do ar');
    return REMOTES[id]() as never;
  });
  globalThis.fetch = jest.fn(async (url: string) => ({
    ok: true,
    json: async () => {
      if (url.includes('/carts/')) return { carts: [] };
      if (url.endsWith('/products/7')) return product;
      return { products: [product], total: 1, skip: 0, limit: 1 };
    },
  })) as unknown as typeof fetch;
  useAuthStore.setState({
    user: {
      id: 1,
      username: 'ana',
      email: 'ana@example.com',
      firstName: 'Ana',
      lastName: 'Souza',
    },
    accessToken: 'token',
  });
});

afterEach(() => {
  ReactTestRenderer.act(() => tree.unmount());
  client.clear();
  down.clear();
  useCartStore.setState({ items: [] });
  jest.restoreAllMocks();
  jest.useRealTimers();
});

/** Deixa downloads, consultas e adiamentos terminarem. */
async function settle() {
  for (let turn = 0; turn < 5; turn += 1) {
    await ReactTestRenderer.act(async () => {
      await jest.advanceTimersByTimeAsync(50);
    });
  }
}

async function renderApp() {
  client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  await ReactTestRenderer.act(async () => {
    tree = ReactTestRenderer.create(
      <SafeAreaProvider
        initialMetrics={{
          frame: { x: 0, y: 0, width: 400, height: 800 },
          insets: { top: 0, left: 0, right: 0, bottom: 0 },
        }}
      >
        <QueryClientProvider client={client}>
          <NavigationContainer>
            <MainTabNavigator />
          </NavigationContainer>
        </QueryClientProvider>
      </SafeAreaProvider>,
    );
  });
  await settle();
}

const screenText = () =>
  tree.root
    .findAllByType(Text)
    .map(node => [node.props.children].flat().join(''))
    .join('\n');

const byLabel = (label: string | RegExp) =>
  tree.root.findAll(
    node =>
      typeof node.props.onPress === 'function' &&
      (typeof label === 'string'
        ? (node.props.accessibilityLabel ?? node.props.label) === label
        : label.test(node.props.accessibilityLabel ?? '')),
  );

async function press(label: string | RegExp) {
  await ReactTestRenderer.act(async () => {
    byLabel(label)[0].props.onPress();
  });
  await settle();
}

test('um bloco fora do ar não derruba o outro e volta ao tentar de novo', async () => {
  down.add('omnistore_loja/HomeShelf');
  await renderApp();

  expect(screenText()).toContain('Ofertas indisponíveis agora');
  expect(screenText()).toContain('Saldo disponível');
  expect(byLabel('Buscar na Loja').length).toBeGreaterThan(0);

  down.clear();
  await press('Tentar novamente');

  expect(screenText()).toContain('Maiores descontos');
  expect(screenText()).toContain('Bolsa de teste');
  expect(screenText()).not.toContain('indisponíveis');
});

test('o contador da aba vale antes de a Loja ser aberta', async () => {
  useCartStore.setState({ items: [{ product, quantity: 2 }] });
  await renderApp();

  expect(byLabel(/^Loja, 2 itens no carrinho/).length).toBeGreaterThan(0);
  expect(loadRemoteModule).not.toHaveBeenCalledWith('omnistore_loja/Module');
});

test('um atalho do Início abre a tela numa Loja ainda não montada', async () => {
  await renderApp();

  await press(/^Bolsa de teste\./);

  expect(screenText()).toContain('Descrição da bolsa');
});

test('"Ver cupons" abre os cupons numa Fidelidade ainda não montada', async () => {
  await renderApp();

  await press('Ver cupons');

  expect(screenText()).toContain('10% OFF na Loja');
});
