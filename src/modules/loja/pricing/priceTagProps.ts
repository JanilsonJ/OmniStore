import type { PriceTagProps } from '@omnistore/ui';
import { formatMoney } from '../../../shared/utils/money';
import type { Product } from '../types/product';
import { discountedPrice } from './price';

/** O omni-ui não conhece `Product` nem a moeda: recebe os textos prontos. */
export function priceTagProps(
  { price, discountPercentage }: Product,
  quantity = 1,
): PriceTagProps {
  return {
    price: formatMoney(discountedPrice(price, discountPercentage, quantity)),
    originalPrice: formatMoney(price * quantity),
    discountPercentage,
  };
}
