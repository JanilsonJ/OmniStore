// Contratos entre host e domínios: só o que cada domínio realmente usa.
export interface LojaModuleProps {
  onCartCountChange?: (count: number) => void;
  /**
   * `true` em telas de foco (produto e carrinho), para o host esconder a barra
   * de abas. O remote deve voltar para `false` ao ser desmontado, inclusive por
   * erro, senão a barra não reaparece.
   */
  onFocusModeChange?: (focused: boolean) => void;
}

export interface FidelidadeModuleProps {
  userId: number;
}
