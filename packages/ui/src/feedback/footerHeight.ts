import { useSyncExternalStore } from 'react';
import { createStore } from '../state/createStore';

// Um mapa, e não um valor só: na troca de tela, o rodapé novo pode ser
// declarado antes de o antigo sair.
const footers = new Map<object, number>();
const tallest = createStore(0);

function publish() {
  tallest.set(Math.max(0, ...footers.values()));
}

/** Declara um rodapé fixo na tela; chame o retorno quando ele sair. */
export function declareFooter(height: number): () => void {
  const key = {};
  footers.set(key, height);
  publish();

  return () => {
    footers.delete(key);
    publish();
  };
}

/** Altura do rodapé fixo à vista, para o que flutua não o cobrir. */
export function useFooterHeight(): number {
  return useSyncExternalStore(tallest.subscribe, tallest.get);
}
