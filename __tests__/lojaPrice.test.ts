import {
  CatalogFilters,
  productsPath,
  refineProducts,
} from '../src/modules/loja/catalog/catalogQuery';
import { cartTotal, discountedPrice } from '../src/modules/loja/pricing/price';
import { Product } from '../src/modules/loja/types/product';

const product = (
  id: number,
  price: number,
  discountPercentage: number,
  category = 'smartphones',
) => ({ id, price, discountPercentage, category } as Product);

const filters = (changes: Partial<CatalogFilters>): CatalogFilters => ({
  search: '',
  category: null,
  sort: 'relevance',
  ...changes,
});

// Linhas e total reais de https://dummyjson.com/carts/user/1.
const CART = [
  { product: product(162, 29.99, 12.13), quantity: 4 },
  { product: product(113, 3999.99, 12.1), quantity: 3 },
  { product: product(122, 299.99, 6.69), quantity: 3 },
  { product: product(138, 8.99, 1.71), quantity: 2 },
];

test('o preço com desconto bate com o discountedTotal da DummyJSON', () => {
  const lines = CART.map(({ product: item, quantity }) =>
    discountedPrice(item.price, item.discountPercentage, quantity),
  );

  expect(lines).toEqual([105.41, 10547.97, 839.76, 17.67]);
  expect(cartTotal(CART)).toBe(11510.81);
  expect(cartTotal([])).toBe(0);
});

test('ordena pelo preço com desconto, e não pelo de tabela', () => {
  const products = [product(1, 100, 0), product(2, 110, 20)];
  const ids = (sort: CatalogFilters['sort']) =>
    refineProducts(products, filters({ sort })).map(item => item.id);

  expect(ids('priceAsc')).toEqual([2, 1]);
  expect(ids('priceDesc')).toEqual([1, 2]);
  expect(ids('relevance')).toEqual([1, 2]);
});

test('com busca e categoria, pede tudo e filtra no app', () => {
  const both = filters({ search: 'i phone', category: 'smartphones' });

  expect(productsPath(both, 0)).toBe(
    '/products/search?q=i%20phone&limit=0&skip=0',
  );
  expect(
    refineProducts([product(1, 10, 0, 'tablets'), product(2, 10, 0)], both).map(
      item => item.id,
    ),
  ).toEqual([2]);
});

test('o que o servidor resolve é paginado', () => {
  expect(productsPath(filters({}), 20)).toBe('/products?limit=20&skip=20');
  expect(
    productsPath(filters({ category: 'laptops', sort: 'rating' }), 0),
  ).toBe('/products/category/laptops?limit=20&skip=0&sortBy=rating&order=desc');
});
