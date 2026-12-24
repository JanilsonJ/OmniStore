import type { CartCoupon } from '../../../shared/types/coupon';
import type { CartItem } from '../types/product';
import { CouponOutcome, evaluateCoupon } from './coupon';

const toCents = (value: number) => Math.round(value * 100);

/**
 * Preço com desconto, a única conta usada para exibir e somar. Arredonda a linha
 * inteira (preço × quantidade), como o `discountedTotal` dos carrinhos da
 * DummyJSON; arredondar o unitário e multiplicar daria outros centavos.
 */
export function discountedPrice(
  price: number,
  discountPercentage: number,
  quantity = 1,
): number {
  return toCents(price * quantity * (1 - discountPercentage / 100)) / 100;
}

/** Soma das linhas já arredondadas, em centavos para não acumular erro. */
export function cartTotal(items: readonly CartItem[]): number {
  const cents = items.reduce(
    (sum, { product, quantity }) =>
      sum +
      toCents(
        discountedPrice(product.price, product.discountPercentage, quantity),
      ),
    0,
  );

  return cents / 100;
}

/** Quanto o desconto poupa numa unidade, pela mesma conta do preço exibido. */
export function savings(price: number, discountPercentage: number): number {
  const paid = discountedPrice(price, discountPercentage);
  return (toCents(price) - toCents(paid)) / 100;
}

export type OrderTotals = {
  subtotal: number;
  total: number;
  coupon?: { applied: CartCoupon; outcome: CouponOutcome };
};

/** Subtotal, cupom (se houver) e total: a mesma conta no carrinho e na revisão. */
export function orderTotals(
  items: readonly CartItem[],
  coupon?: CartCoupon | null,
): OrderTotals {
  const subtotal = cartTotal(items);
  if (!coupon) return { subtotal, total: subtotal };

  const outcome = evaluateCoupon(items, coupon);
  const discount = outcome.status === 'applied' ? outcome.discount : 0;
  return {
    subtotal,
    total: (toCents(subtotal) - toCents(discount)) / 100,
    coupon: { applied: coupon, outcome },
  };
}
