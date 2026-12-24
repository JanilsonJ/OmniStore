import type { StoreRequest } from '../types/modules';

// O pedido atravessa builds: quem cria pode ser mais novo que a Loja. A
// categoria entra no caminho da API, por isso só passa o formato de um slug.
const SLUG = /^[a-z0-9-]+$/;

/** `null` quando esta versão da Loja não sabe abrir o que foi pedido. */
export function parseStoreRequest(value: unknown): StoreRequest | null {
  if (typeof value !== 'object' || value === null) return null;

  const { screen, category, productId } = value as Record<string, unknown>;

  switch (screen) {
    case 'catalog':
      if (category === undefined) return { screen };
      return typeof category === 'string' && SLUG.test(category)
        ? { screen, category }
        : null;
    case 'product':
      return typeof productId === 'number' &&
        Number.isInteger(productId) &&
        productId > 0
        ? { screen, productId }
        : null;
    case 'search':
    case 'cart':
      return { screen };
    default:
      return null;
  }
}
