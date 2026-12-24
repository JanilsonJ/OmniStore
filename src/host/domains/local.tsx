import type { ComponentType } from 'react';

// Modo local: os domínios entram no bundle do host.
export { LojaModule } from '../../modules/loja';
export { FidelidadeModule } from '../../modules/fidelidade';

// A demonstração só existe quando há Module Federation.
export const FederationDemoScreen: ComponentType | undefined = undefined;
