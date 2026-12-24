import type { ComponentType } from 'react';

// Modo local: os domínios entram no bundle do host.
export { LojaModule } from '../../modules/loja';
export { HomeShelf } from '../../modules/loja/HomeShelf';
export { FidelidadeModule } from '../../modules/fidelidade';
export { PointsSummary } from '../../modules/fidelidade/PointsSummary';

// A demonstração e o diagnóstico só existem quando há Module Federation.
export const FederationDemoScreen: ComponentType | undefined = undefined;
export const FederationDiagnostics:
  | ComponentType<{ onOpenDemo: () => void }>
  | undefined = undefined;
