import type { ComponentType } from 'react';
import type {
  FidelidadeModuleProps,
  LojaModuleProps,
} from '../../shared/types/modules';
import { createRemoteComponent } from '../federation/createRemoteComponent';
import { loadRemoteModule } from '../federation/loadRemoteModule';
import { FederationDemoScreen as DemoScreen } from '../screens/FederationDemoScreen';
import { FederationDiagnostics as Diagnostics } from '../components/FederationDiagnostics';

// Modo federado: cada domínio vem do próprio build, em runtime.
export const LojaModule = createRemoteComponent<LojaModuleProps>(
  'Loja',
  async () => {
    const remote = await loadRemoteModule<
      typeof import('omnistore_loja/Module')
    >('omnistore_loja/Module');
    return remote.LojaModule;
  },
);

export const FidelidadeModule = createRemoteComponent<FidelidadeModuleProps>(
  'Fidelidade',
  async () => {
    const remote = await loadRemoteModule<
      typeof import('omnistore_fidelidade/Module')
    >('omnistore_fidelidade/Module');
    return remote.FidelidadeModule;
  },
);

export const FederationDemoScreen: ComponentType | undefined = __DEV__
  ? DemoScreen
  : undefined;

export const FederationDiagnostics:
  | ComponentType<{ onOpenDemo: () => void }>
  | undefined = __DEV__ ? Diagnostics : undefined;
