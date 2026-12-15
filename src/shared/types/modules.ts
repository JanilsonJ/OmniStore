export interface BaseModuleProps {
  userId: number;
  accessToken: string;
}

export interface LojaModuleProps extends BaseModuleProps {
  onCartCountChange?: (count: number) => void;
}

export interface FidelidadeModuleProps extends BaseModuleProps {}
