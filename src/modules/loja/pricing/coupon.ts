import type { CartCoupon } from '../../../shared/types/coupon';
import { formatMoney } from '../../../shared/utils/money';
import { categoryLabel } from '../catalog/categories';
import type { CartItem } from '../types/product';
import { cartTotal } from './price';

export type CouponOutcome =
  | { status: 'applied'; discount: number }
  | { status: 'noEligibleItem' }
  | { status: 'belowMinimum'; missing: number };

/** O desconto do cupom sobre o carrinho, em reais, ou por que ele não vale. */
export function evaluateCoupon(
  items: readonly CartItem[],
  { discount, minSubtotal = 0, categories }: CartCoupon,
): CouponOutcome {
  const eligible = categories
    ? items.filter(({ product }) => categories.includes(product.category))
    : items;
  if (eligible.length === 0) return { status: 'noEligibleItem' };

  // Contas em centavos para o desconto não carregar erro de ponto flutuante.
  const missing =
    Math.round(minSubtotal * 100) - Math.round(cartTotal(items) * 100);
  if (missing > 0) return { status: 'belowMinimum', missing: missing / 100 };

  const base = Math.round(cartTotal(eligible) * 100);
  return { status: 'applied', discount: discountCents(discount, base) / 100 };
}

function discountCents(discount: CartCoupon['discount'], base: number) {
  switch (discount.kind) {
    case 'percent':
      return Math.round((base * discount.percent) / 100);
    case 'amount':
      // Um desconto fixo nunca passa do que há de elegível.
      return Math.min(Math.round(discount.value * 100), base);
    case 'freeShipping':
      return 0;
  }
}

const listCategories = (slugs: string[]) =>
  slugs.map(categoryLabel).join(' e ');

const FREE_SHIPPING_NOTE = 'Não há frete nesta demonstração: o total não muda.';

/** O que dizer sob o código do cupom; `undefined` quando o desconto fala por si. */
export function couponNote(
  coupon: CartCoupon,
  outcome: CouponOutcome,
): string | undefined {
  switch (outcome.status) {
    case 'noEligibleItem':
      return `Vale só para ${listCategories(coupon.categories ?? [])}.`;
    case 'belowMinimum':
      return `Faltam ${formatMoney(
        outcome.missing,
      )}: vale em pedidos a partir de ${formatMoney(coupon.minSubtotal ?? 0)}.`;
    case 'applied':
      return coupon.discount.kind === 'freeShipping'
        ? FREE_SHIPPING_NOTE
        : undefined;
  }
}
