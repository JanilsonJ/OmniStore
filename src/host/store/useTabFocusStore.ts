import { create } from 'zustand';

interface TabFocusState {
  /** A Loja está numa tela de foco, como produto ou carrinho. */
  lojaFocusMode: boolean;
  setLojaFocusMode: (lojaFocusMode: boolean) => void;
}

/**
 * Fora do estado do navegador de abas: abrir um produto muda só a barra, sem
 * renderizar de novo todas as abas no meio da transição.
 */
export const useTabFocusStore = create<TabFocusState>()(set => ({
  lojaFocusMode: false,
  setLojaFocusMode: lojaFocusMode => set({ lojaFocusMode }),
}));
