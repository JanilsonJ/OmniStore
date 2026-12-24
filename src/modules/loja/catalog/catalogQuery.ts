import { discountedPrice } from '../pricing/price';
import type { Product } from '../types/product';

export type SortOrder = 'relevance' | 'priceAsc' | 'priceDesc' | 'rating';

export type CatalogFilters = {
  search: string;
  category: string | null;
  sort: SortOrder;
};

export const SORT_OPTIONS: ReadonlyArray<{ value: SortOrder; label: string }> =
  [
    { value: 'relevance', label: 'Relevância' },
    { value: 'priceAsc', label: 'Menor preço' },
    { value: 'priceDesc', label: 'Maior preço' },
    { value: 'rating', label: 'Melhor avaliação' },
  ];

export const sortLabel = (sort: SortOrder) =>
  SORT_OPTIONS.find(option => option.value === sort)?.label ?? '';

const PAGE_SIZE = 20;

const PRICE_DIRECTION: Partial<Record<SortOrder, 1 | -1>> = {
  priceAsc: 1,
  priceDesc: -1,
};

/**
 * Casos que o servidor não resolve e que exigem a lista inteira de uma vez:
 * - preço: o servidor ordena pelo preço de tabela, não pelo que é exibido;
 * - busca com categoria: a DummyJSON não combina as duas.
 * São no máximo 194 produtos, e a lista é virtualizada.
 */
export function needsFullList({
  search,
  category,
  sort,
}: CatalogFilters): boolean {
  return (
    PRICE_DIRECTION[sort] !== undefined || (search !== '' && category !== null)
  );
}

/** Caminho da API para uma página, a partir do item `skip`. */
export function productsPath(filters: CatalogFilters, skip: number): string {
  const { search, category, sort } = filters;
  // `limit=0` pede tudo.
  const params = [
    `limit=${needsFullList(filters) ? 0 : PAGE_SIZE}`,
    `skip=${skip}`,
  ];
  if (sort === 'rating') params.push('sortBy=rating', 'order=desc');

  let base = '/products';
  if (search) {
    base = '/products/search';
    params.unshift(`q=${encodeURIComponent(search)}`);
  } else if (category) {
    base = `/products/category/${category}`;
  }

  return `${base}?${params.join('&')}`;
}

/** O que o app faz sobre a lista inteira: categoria da busca e preço. */
export function refineProducts(
  products: readonly Product[],
  { category, sort }: CatalogFilters,
): Product[] {
  const found = products.filter(
    product => !category || product.category === category,
  );
  const direction = PRICE_DIRECTION[sort];
  if (!direction) return found;

  const paid = ({ price, discountPercentage }: Product) =>
    discountedPrice(price, discountPercentage);

  return found.sort((a, b) => (paid(a) - paid(b)) * direction);
}
