// Contratos entre host e domínios: só o que cada domínio realmente usa.
export interface LojaModuleProps {
  onCartCountChange?: (count: number) => void;
  /**
   * `true` em telas de foco (busca, produto, carrinho, revisão e confirmação),
   * para o host esconder a barra de abas. O remote deve voltar para `false` ao ser desmontado, inclusive por
   * erro, senão a barra não reaparece.
   */
  onFocusModeChange?: (focused: boolean) => void;
  /**
   * Pede ao host que abra o Início, depois de um pedido. A Loja não conhece as
   * abas; sem esta prop, o atalho não aparece.
   */
  onOpenHome?: () => void;
}

export interface FidelidadeModuleProps {
  userId: number;
}
