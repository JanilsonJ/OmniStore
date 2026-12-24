import type { IconName } from '@omnistore/ui';

type Category = { slug: string; label: string; icon?: IconName };

/**
 * As categorias da DummyJSON traduzidas, na ordem dos chips. A lista é fixa para
 * os filtros não dependerem de mais uma requisição.
 */
export const CATEGORIES: readonly Category[] = [
  { slug: 'smartphones', label: 'Celulares', icon: 'phone' },
  { slug: 'laptops', label: 'Notebooks', icon: 'laptop' },
  { slug: 'mobile-accessories', label: 'Acessórios', icon: 'headphones' },
  { slug: 'mens-shoes', label: 'Calçados masculinos', icon: 'shoe' },
  { slug: 'womens-shoes', label: 'Calçados femininos', icon: 'shoe' },
  { slug: 'womens-bags', label: 'Bolsas', icon: 'handbag' },
  { slug: 'beauty', label: 'Beleza', icon: 'spark' },
  { slug: 'fragrances', label: 'Perfumes' },
  { slug: 'skin-care', label: 'Cuidados com a pele' },
  { slug: 'tablets', label: 'Tablets' },
  { slug: 'mens-shirts', label: 'Camisas masculinas' },
  { slug: 'mens-watches', label: 'Relógios masculinos' },
  { slug: 'womens-watches', label: 'Relógios femininos' },
  { slug: 'womens-dresses', label: 'Vestidos' },
  { slug: 'tops', label: 'Blusas' },
  { slug: 'womens-jewellery', label: 'Joias' },
  { slug: 'sunglasses', label: 'Óculos de sol' },
  { slug: 'sports-accessories', label: 'Esportes' },
  { slug: 'furniture', label: 'Móveis' },
  { slug: 'home-decoration', label: 'Decoração' },
  { slug: 'kitchen-accessories', label: 'Cozinha' },
  { slug: 'groceries', label: 'Mercado' },
  { slug: 'motorcycle', label: 'Motos' },
  { slug: 'vehicle', label: 'Veículos' },
];

const SHORTCUTS = [
  'smartphones',
  'laptops',
  'mobile-accessories',
  'womens-shoes',
  'womens-bags',
];

/** As categorias em destaque no Início. Todas têm ícone. */
export const SHORTCUT_CATEGORIES = CATEGORIES.filter(
  (category): category is Required<Category> =>
    SHORTCUTS.includes(category.slug) && category.icon !== undefined,
);

/** Uma categoria nova na API aparece com o nome original. */
export function categoryLabel(slug: string): string {
  return CATEGORIES.find(category => category.slug === slug)?.label ?? slug;
}
