import { create } from 'zustand';
import type { CatalogFilters } from '../catalog/catalogQuery';

interface CatalogState extends CatalogFilters {
  setFilters: (filters: Partial<CatalogFilters>) => void;
  clearFilters: () => void;
}

const NO_FILTERS: CatalogFilters = {
  search: '',
  category: null,
  sort: 'relevance',
};

/**
 * Busca, categoria e ordem aplicadas, compartilhadas entre o catálogo e a tela
 * de busca. Não persiste: cada abertura começa no catálogo inteiro.
 */
export const useCatalogStore = create<CatalogState>()(set => ({
  ...NO_FILTERS,
  setFilters: filters => set(filters),
  clearFilters: () => set(NO_FILTERS),
}));
