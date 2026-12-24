import { orderTotals, savings } from '../src/modules/loja/pricing/price';
import {
  selectCartCount,
  useCartStore,
} from '../src/modules/loja/store/useCartStore';
import { Product } from '../src/modules/loja/types/product';

const product = (id: number) =>
  ({ id, price: 100, discountPercentage: 10 } as Product);

const cart = () => useCartStore.getState();
const lines = () =>
  cart().items.map(item => [item.product.id, item.quantity] as const);

beforeEach(() => {
  cart().clearCart();
  [1, 2, 3].forEach(id => cart().addItem(product(id)));
  cart().updateQuantity(2, 1);
});

test('"Desfazer" devolve o item à mesma posição, com a quantidade', () => {
  const removed = cart().removeItem(2);
  expect(lines()).toEqual([
    [1, 1],
    [3, 1],
  ]);

  cart().restoreItem(removed!);

  expect(lines()).toEqual([
    [1, 1],
    [2, 2],
    [3, 1],
  ]);
});

test('"Desfazer" depois de adicionar de novo soma em vez de duplicar', () => {
  const removed = cart().removeItem(2);
  cart().addItem(product(2));

  cart().restoreItem(removed!);

  expect(lines()).toEqual([
    [1, 1],
    [3, 1],
    [2, 3],
  ]);
});

test('subtotal, total e contador acompanham o carrinho', () => {
  expect(orderTotals(cart().items)).toEqual({ subtotal: 360, total: 360 });
  expect(selectCartCount(cart())).toBe(4);
  expect(savings(549.99, 13.66)).toBe(75.13);
  expect(cart().removeItem(99)).toBeUndefined();
});
