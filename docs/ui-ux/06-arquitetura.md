# Arquitetura do design system e das animações na federação

> **Status:** plano aprovado e implementado em 24/12/2026. Onde o código divergiu, e o que ficou pendente, está no [progresso](08-progresso.md). [Voltar ao índice](README.md).

É a parte mais arriscada do plano e a que mais ensina sobre Module Federation. Por isso ela é provada primeiro, com um botão e um toast, antes de existir o resto.

## O problema

Uma pasta importada pelo host e pelos remotes é compilada dentro de **cada** bundle. Sem declará-la em `shared`, cada build tem a sua cópia: um `createContext` ou uma fila de toasts no nível do módulo viram objetos diferentes. O remote chamaria `toast.show()` e nada apareceria no host.

Isso é o comportamento esperado do Module Federation, reproduzido na Fase 1: sem o `shared`, o toast do remote não apareceu ([progresso](08-progresso.md#fase-1-provas-de-federação)).

## A solução proposta

```mermaid
flowchart TB
  Host[omnistore_host<br/>monta FeedbackHost, FloatingTabBar e tema] -->|fornece, eager| UI["@omnistore/ui<br/>uma instância no share scope"]
  Loja[omnistore_loja] -->|consome| UI
  Fid[omnistore_fidelidade] -->|consome| UI
  UI --> Bin[Binário Android<br/>svg, reanimated, worklets, gesture-handler, screens, MMKV]
```

## Alternativas

| Opção | Como funciona | Ganha | Perde |
| --- | --- | --- | --- |
| A. Pacote local compartilhado (recomendada) | omni-ui em packages/ui, instalado por "file:", declarado em SHARED_PACKAGES como singleton | Uma instância; toast e sheet globais; mesma versão visual | Remote depende da versão do host; publicar o sistema exige combinar versões |
| B. Cópia por build, sem estado | Cada bundle leva o seu omni-ui; nada de Context nem fila no módulo; toast vira callback do contrato | Remotes independentes de verdade | Código repetido; um remote antigo fica visualmente diferente; contrato cresce |
| C. Host injeta componentes por props | Remotes recebem Button, Toast etc. do host | Sem shared | Acoplamento alto e tipos difíceis; não recomendada |

## O que muda na configuração (esboço anterior à implementação)

A configuração testada está em [`federation/config`](../../federation/config); este esboço fica como registro do plano.

```ts
// federation/config/shared.mjs
const SHARED_PACKAGES = [
  // ...os que já existem
  '@omnistore/ui',
  'react-native-svg',
  'react-native-reanimated',
  'react-native-worklets',
  'react-native-gesture-handler',
];

// packages/ui/package.json
{
  "name": "@omnistore/ui",
  "version": "0.1.0",
  "main": "src/index.ts"
}

// package.json do app
"@omnistore/ui": "file:packages/ui"
```

### Cuidados

- Importar sempre de `'@omnistore/ui'`. Subcaminho não casa com a chave exata (só com barra no final) e viraria cópia.
- `getInstalledVersion` lê node_modules; a dependência "file:" cria o link que ela precisa.
- Conferir se o SWC do Re.Pack e o Jest transformam o pacote ligado por link.
- Subir a versão do pacote a cada mudança de API.
- É um pacote local, não a adoção de um monorepo.
- Alternativa sem pacote (alias + `import` no shared): a documentação consultada não diz se funciona; só adotar se a prova passar.

## Experimentos que o design system permite

| Experimento | Hipótese a testar |
| --- | --- |
| Remote chama toast, host exibe | Só funciona com o pacote compartilhado; sem ele, nada aparece |
| Remote compilado com omni-ui 0.2 em host com 0.1 | Com singleton e a estratégia loaded-first, o remote recebe a 0.1; uma API nova falharia em runtime |
| Derrubar o remote com o Início aberto | Só o widget daquele remote mostra erro |
| Worklet escrito dentro da Loja | Só roda se o build do remote aplicar o plugin e as versões baterem com o binário |
| Dois exposes do mesmo container | HomeShelf e Module usam a mesma store do carrinho, e o contador apareceria antes de abrir a aba |

## Dependências novas

| Item | Decisão | Motivo |
| --- | --- | --- |
| react-native-svg 15.16.2 | Adicionar | Ícones próprios. É nativo: exige novo APK e entra no shared |
| Fonte Manrope | Adicionar | Asset nativo: também exige novo APK |
| Reanimated 4.9.0 + Worklets 0.15.0 | Adicionar (revisto) | Elemento compartilhado, animações de layout e gestos. Compatíveis com RN 0.89 pela tabela do próprio pacote. São nativos: novo APK, shared e plugin Babel em cada build |
| Gesture Handler 3 | Adicionar após prova | Arrastar item e painel. A versão 3.5.2 não declara suporte ao RN 0.89: testar; se falhar, PanResponder |
| Biblioteca de UI pronta | Não | O objetivo é componente próprio |
| Clipboard | Não | Em vez de copiar o código, "Usar na Loja" aplica o cupom |

## Animação na federação (esboço anterior à implementação)

O que foi testado está no [progresso](08-progresso.md#fase-1-provas-de-federação) e em [`federation/config/rules.mjs`](../../federation/config/rules.mjs).

```ts
// babel.config.js
module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: ['react-native-worklets/plugin'],
};

// rspack.config.mjs E createRemoteConfig.mjs
module: { rules: [
  // troca getJsTransformRules() por uma regra
  // com @callstack/repack/babel-swc-loader
]},
plugins: [
  new ReanimatedPlugin({
    unstable_disableTransform: true,
  }),
]
```

### Por que isso importa aqui

- Hoje as regras usam `builtin:swc-loader`, que não lê o `babel.config.js`: sem ajuste, os worklets não são transformados.
- Caminho documentado pelo Re.Pack 5: o de cima. Alternativa menor: manter as regras e usar `new ReanimatedPlugin()`, que tem loader próprio; o código dele marca esse caminho para remoção na versão 6.
- Host e **todos** os remotes precisam da mesma transformação e das mesmas versões.
- O exemplo oficial da Callstack (super-app-showcase) declara as três bibliotecas como singleton, com React Native 0.88.1.
- Não verificado: um worklet que vem de um bundle remoto rodando neste app.
- `GestureHandlerRootView` fica no host.

## Contratos: o que o host passa a combinar com os remotes

```ts
// src/shared/types/modules.ts (esboço do plano; o contrato real está no arquivo)
type StoreRequest =
  | { screen: 'catalog'; category?: string }
  | { screen: 'product'; productId: number }
  | { screen: 'cart' };

type CouponRef = { code: string };
// espaço da barra flutuante: useTabBarInset() do omni-ui (na opção B, vira prop)

export interface LojaModuleProps {
  onCartCountChange?: (count: number) => void;      // já existe
  onFocusModeChange?: (focused: boolean) => void;   // esconder as abas
  request?: StoreRequest;                           // atalhos do Início
  coupon?: CouponRef;                               // vindo da Fidelidade
}
export interface FidelidadeModuleProps {
  userId: number;                                   // já existe
  onUseCoupon?: (coupon: CouponRef) => void;
}
// novos exposes: omnistore_loja/HomeShelf e omnistore_fidelidade/PointsSummary
export interface HomeShelfProps {
  onOpen: (request: StoreRequest) => void;
  onCartCountChange?: (count: number) => void;
}
export interface PointsSummaryProps {
  userId: number;
  onOpenCoupons: () => void;
}
```

### Configurações escolhidas em 24/12/2026

Duas delas atravessam a fronteira host/remote e ainda precisam de desenho na Fase 2:

- **Animação desligada:** o host guarda a preferência (Zustand) e a repassa ao omni-ui, que a combina com a do sistema. Os remotes leem do omni-ui. O pacote continua sem conhecer Zustand.
- **Barra encolhendo:** a Loja precisa avisar a rolagem do catálogo. Proposta: um hook do omni-ui, ao lado de `useTabBarInset`, sem nova prop no contrato.

## Organização do código

```ts
packages/ui/          @omnistore/ui
  src/tokens/         cores, tipo, espaço
  src/theme/          useTheme
  src/primitives/     Text, Icon, Surface
  src/components/     Button, TextField...
  src/feedback/       toast, FeedbackHost
  src/motion/         tokens, presets
  src/index.ts        única porta de entrada

src/host/
  screens/            Login, Cadastro,
                      Início, Perfil
  navigation/         FloatingTabBar, NavRail
```

```ts
src/modules/loja/
  index.tsx           expose ./Module
  HomeShelf.tsx       expose ./HomeShelf
  components/         ProductCard, CartLine
  screens/            + Busca, Revisão

src/modules/fidelidade/
  index.tsx           expose ./Module
  PointsSummary.tsx   expose ./PointsSummary
  components/         PointsCard, CouponTicket
  screens/

src/shared/
  utils/money.ts      formatMoney
```

## O que vai quebrar e precisa ser ajustado junto

- `__tests__/createRemoteComponent.test.tsx` procura um `TouchableOpacity`: ao redesenhar a tela de erro, buscar por `testID`.
- Jest precisa de mocks de react-native-svg, Reanimated e Gesture Handler.
- `tsconfig.json` e lint precisam enxergar `packages/ui`.
- README e AGENTS.md devem registrar o que passar a existir.
