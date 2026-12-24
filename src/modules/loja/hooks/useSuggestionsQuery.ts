import { useQuery } from '@tanstack/react-query';
import { lojaService } from '../services/lojaService';
import { useDebouncedValue } from './useDebouncedValue';

const DEBOUNCE_MS = 300;
// Uma letra casaria com quase o catálogo inteiro.
const MIN_LENGTH = 2;

/** Sugestões da API para o que está sendo digitado. */
export function useSuggestionsQuery(text: string) {
  const term = useDebouncedValue(text.trim(), DEBOUNCE_MS);
  const enabled = term.length >= MIN_LENGTH;
  const query = useQuery({
    queryKey: ['loja', 'suggestions', term],
    queryFn: () => lojaService.getSuggestions(term),
    enabled,
  });

  return { ...query, term, enabled };
}
