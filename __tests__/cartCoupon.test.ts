import { toCartCoupon } from '../src/modules/fidelidade/rules/cartCoupon';
import { fidelidadeService } from '../src/modules/fidelidade/services/fidelidadeService';
import { orderTotals } from '../src/modules/loja/pricing/price';
import { useCartStore } from '../src/modules/loja/store/useCartStore';
import { CartItem, Product } from '../src/modules/loja/types/product';
import { CartCoupon } from '../src/shared/types/coupon';
import { parseCartCoupon } from '../src/shared/utils/parseCartCoupon';

const line = (price: number, category = 'beauty', quantity = 1): CartItem => ({
  product: {
    id: price,
    price,
    category,
    discountPercentage: 0,
  } as Product,
  quantity,
});

const percent: CartCoupon = {
  code: 'OMNI10',
  discount: { kind: 'percent', percent: 10 },
};
const tech: CartCoupon = {
  code: 'TECH50',
  discount: { kind: 'amount', value: 50 },
  categories: ['smartphones', 'laptops'],
};
const shipping: CartCoupon = {
  code: 'FRETEGRATIS',
  discount: { kind: 'freeShipping' },
  minSubtotal: 100,
};

test('o percentual arredonda o meio centavo e o total fecha com o resumo', () => {
  // 10% de 727,15 são 72,715.
  expect(orderTotals([line(727.15)], percent)).toMatchObject({
    subtotal: 727.15,
    total: 654.43,
    coupon: { outcome: { status: 'applied', discount: 72.72 } },
  });
});

test('o desconto fixo vale só nas categorias e não passa delas', () => {
  expect(orderTotals([line(200)], tech)).toMatchObject({
    total: 200,
    coupon: { outcome: { status: 'noEligibleItem' } },
  });
  expect(orderTotals([line(200), line(30, 'laptops')], tech)).toMatchObject({
    subtotal: 230,
    total: 200,
  });
  expect(orderTotals([line(80, 'smartphones')], tech).total).toBe(30);
});

test('o mínimo do pedido é respeitado e o frete grátis não muda o total', () => {
  expect(orderTotals([line(99.99)], shipping).coupon?.outcome).toEqual({
    status: 'belowMinimum',
    missing: 0.01,
  });
  expect(orderTotals([line(100)], shipping)).toMatchObject({
    total: 100,
    coupon: { outcome: { status: 'applied', discount: 0 } },
  });
});

test('todo cupom que a Fidelidade envia é aceito pela Loja', async () => {
  const coupons = await fidelidadeService.getAvailableCoupons();

  for (const coupon of coupons) {
    const sent = toCartCoupon(coupon);
    expect(parseCartCoupon(JSON.parse(JSON.stringify(sent)))).toEqual(sent);
  }
});

test('recusa o que esta versão não sabe aplicar', () => {
  const invalid: unknown[] = [
    null,
    'OMNI10',
    // O formato de antes do contrato.
    { id: 'cp-1', code: 'OMNI10', pointsCost: 500 },
    { code: 'X' },
    { code: 'X', discount: { kind: 'buyOneGetOne' } },
    { code: 'X', discount: { kind: 'percent', percent: 101 } },
    { code: 'X', discount: { kind: 'amount', value: -5 } },
    { ...percent, minSubtotal: '100' },
    { ...percent, categories: [] },
    // Uma regra nova não pode ser ignorada em silêncio.
    { ...percent, maxDiscount: 5 },
    { code: 'X', discount: { kind: 'percent', percent: 10, maxDiscount: 5 } },
  ];

  invalid.forEach(value => expect(parseCartCoupon(value)).toBeNull());
});

test('o cupom sai com o pedido e não passa para outra conta', () => {
  const cart = () => useCartStore.getState();

  cart().applyCoupon(percent, 1);
  cart().keepCouponFor(1);
  expect(cart().coupon).toEqual(percent);

  cart().keepCouponFor(2);
  expect(cart().coupon).toBeNull();

  cart().applyCoupon(percent, 2);
  cart().clearCart();
  expect(cart().coupon).toBeNull();
});
