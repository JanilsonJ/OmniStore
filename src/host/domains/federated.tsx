import type { ComponentType } from 'react';
import type {
  FidelidadeModuleProps,
  HomeShelfProps,
  LojaModuleProps,
  PointsSummaryProps,
} from '../../shared/types/modules';
import { shelfViews, summaryViews } from '../components/homeBlockViews';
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

// Os blocos do Início são outros exposes dos mesmos containers: cada um tem a
// sua espera e a sua falha, e usa as mesmas stores do módulo da aba.
export const HomeShelf = createRemoteComponent<HomeShelfProps>(
  'Loja',
  async () => {
    const remote = await loadRemoteModule<
      typeof import('omnistore_loja/HomeShelf')
    >('omnistore_loja/HomeShelf');
    return remote.HomeShelf;
  },
  shelfViews,
);

export const PointsSummary = createRemoteComponent<PointsSummaryProps>(
  'Fidelidade',
  async () => {
    const remote = await loadRemoteModule<
      typeof import('omnistore_fidelidade/PointsSummary')
    >('omnistore_fidelidade/PointsSummary');
    return remote.PointsSummary;
  },
  summaryViews,
);

export const FederationDemoScreen: ComponentType | undefined = __DEV__
  ? DemoScreen
  : undefined;

export const FederationDiagnostics:
  | ComponentType<{ onOpenDemo: () => void }>
  | undefined = __DEV__ ? Diagnostics : undefined;
