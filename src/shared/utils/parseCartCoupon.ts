import type { CartCoupon } from '../types/coupon';

// O TypeScript não vale em runtime: quem envia o cupom é outro build, que pode
// ser de outra versão. O mesmo vale para o que foi salvo no aparelho.

const KEYS = ['code', 'discount', 'minSubtotal', 'categories'];
const DISCOUNT_KEYS: Record<CartCoupon['discount']['kind'], string[]> = {
  percent: ['kind', 'percent'],
  amount: ['kind', 'value'],
  freeShipping: ['kind'],
};

const hasOnly = (value: object, keys: string[]) =>
  Object.keys(value).every(key => keys.includes(key));

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const isPositive = (value: unknown): value is number =>
  typeof value === 'number' && Number.isFinite(value) && value > 0;

const isText = (value: unknown): value is string =>
  typeof value === 'string' && value.length > 0;

function parseDiscount(value: unknown): CartCoupon['discount'] | null {
  if (!isRecord(value)) return null;

  const { kind } = value;
  if (kind !== 'percent' && kind !== 'amount' && kind !== 'freeShipping') {
    return null;
  }
  if (!hasOnly(value, DISCOUNT_KEYS[kind])) return null;

  switch (kind) {
    case 'percent':
      return isPositive(value.percent) && value.percent <= 100
        ? { kind: 'percent', percent: value.percent }
        : null;
    case 'amount':
      return isPositive(value.value)
        ? { kind: 'amount', value: value.value }
        : null;
    case 'freeShipping':
      return { kind: 'freeShipping' };
  }
}

/** `null` quando o valor não é um cupom que esta versão sabe aplicar. */
export function parseCartCoupon(value: unknown): CartCoupon | null {
  if (!isRecord(value)) return null;
  // Um campo desconhecido é uma regra que ficaria sem ser cumprida.
  if (!hasOnly(value, KEYS)) return null;

  const { code, minSubtotal, categories } = value;
  const discount = parseDiscount(value.discount);
  if (!isText(code) || !discount) return null;

  const coupon: CartCoupon = { code, discount };

  if (minSubtotal !== undefined) {
    if (!isPositive(minSubtotal)) return null;
    coupon.minSubtotal = minSubtotal;
  }

  if (categories !== undefined) {
    if (!Array.isArray(categories) || categories.length === 0) return null;
    if (!categories.every(isText)) return null;
    coupon.categories = categories;
  }

  return coupon;
}
