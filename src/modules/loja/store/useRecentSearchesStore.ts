import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { zustandStorage } from '../../../shared/utils/storage';

const MAX_RECENT = 5;

interface RecentSearchesState {
  terms: string[];
  add: (term: string) => void;
}

export const useRecentSearchesStore = create<RecentSearchesState>()(
  persist(
    set => ({
      terms: [],
      add: term =>
        set(({ terms }) => {
          const others = terms.filter(
            other => other.toLowerCase() !== term.toLowerCase(),
          );
          return { terms: [term, ...others].slice(0, MAX_RECENT) };
        }),
    }),
    {
      name: 'loja-recent-searches',
      storage: createJSONStorage(() => zustandStorage),
    },
  ),
);
