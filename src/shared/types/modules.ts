// Contratos entre host e domínios: só o que cada domínio realmente usa.
export interface LojaModuleProps {
  onCartCountChange?: (count: number) => void;
}

export interface FidelidadeModuleProps {
  userId: number;
}
