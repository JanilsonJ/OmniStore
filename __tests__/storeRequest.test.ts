import { parseStoreRequest } from '../src/shared/utils/parseStoreRequest';

test('aceita os atalhos que a Loja sabe abrir', () => {
  const requests = [
    { screen: 'catalog' },
    { screen: 'catalog', category: 'womens-bags' },
    { screen: 'search' },
    { screen: 'product', productId: 7 },
    { screen: 'cart' },
  ];

  expect(requests.map(parseStoreRequest)).toEqual(requests);
});

test('recusa o que outro build pode mandar de errado', () => {
  const invalid = [
    null,
    'cart',
    { screen: 'wishlist' },
    { screen: 'product' },
    { screen: 'product', productId: '7' },
    { screen: 'product', productId: 1.5 },
    // Entraria no caminho da API.
    { screen: 'catalog', category: 'beauty?limit=0' },
    { screen: 'catalog', category: '../auth' },
  ];

  expect(invalid.map(parseStoreRequest)).toEqual(invalid.map(() => null));
});
