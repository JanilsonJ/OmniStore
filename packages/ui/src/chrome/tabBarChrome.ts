import { useCallback, useEffect, useRef, useSyncExternalStore } from 'react';
import type { NativeScrollEvent, NativeSyntheticEvent } from 'react-native';
import { createStore } from '../state/createStore';
import { space } from '../tokens/spacing';

// Combinado entre quem desenha a barra (host) e as telas que ficam atrás dela
// (host e remotes), sem passar pelo contrato de cada módulo.
const inset = createStore(0);
const railInset = createStore(0);
const compact = createStore(false);
const hidden = createStore(false);

// Rolagem mínima para mudar a barra, para ela não piscar com o dedo parado.
const SCROLL_SLOP = space[3];

/** Lado do host, mais o `expand` para quando o conteúdo rolado é trocado. */
export const tabBarChrome = {
  /** Publica o espaço que as telas devem deixar no fim do conteúdo. */
  setInset(value: number): void {
    inset.set(value);
  },
  /** Largura ocupada pelo trilho lateral além da área do sistema, ou 0. */
  setRailInset(value: number): void {
    railInset.set(value);
  },
  setHidden(value: boolean): void {
    hidden.set(value);
  },
  expand(): void {
    compact.set(false);
  },
  /** Chamado quando a barra deixa de existir. */
  reset(): void {
    inset.set(0);
    railInset.set(0);
    compact.set(false);
    hidden.set(false);
  },
};

/**
 * Espaço que o conteúdo deve deixar embaixo: a barra flutuante, ou só a área do
 * sistema quando ela está escondida. Use em `contentContainerStyle` das listas.
 */
export function useTabBarInset(): number {
  return useSyncExternalStore(inset.subscribe, inset.get);
}

/**
 * Espaço à esquerda ocupado pelo trilho das telas largas (0 nas estreitas).
 * `Screen` e `AppBar` já o descontam; só quem calcula larguras a partir da
 * janela, como uma grade, precisa lê-lo. Telas de foco o ignoram.
 */
export function useRailInset(): number {
  return useSyncExternalStore(railInset.subscribe, railInset.get);
}

/** Para o que flutua sobre a tela, como o toast; o conteúdo não usa. */
export function useTabBarHidden(): boolean {
  return useSyncExternalStore(hidden.subscribe, hidden.get);
}

/** `true` enquanto a última rolagem informada foi para baixo. */
export function useTabBarCompact(): boolean {
  return useSyncExternalStore(compact.subscribe, compact.get);
}

/**
 * `onScroll` para a lista que pode encolher a barra. Quem decide se ela encolhe
 * é o host, conforme a preferência do usuário.
 */
export function useReportTabBarScroll() {
  const lastOffset = useRef(0);

  useEffect(() => tabBarChrome.expand, []);

  return useCallback((event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offset = event.nativeEvent.contentOffset.y;
    const delta = offset - lastOffset.current;
    const atTop = offset <= 0;

    // Sem atualizar a posição, uma rolagem lenta vai se acumulando.
    if (!atTop && Math.abs(delta) < SCROLL_SLOP) return;

    lastOffset.current = offset;
    compact.set(!atTop && delta > 0);
  }, []);
}
