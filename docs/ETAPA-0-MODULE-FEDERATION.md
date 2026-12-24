# Etapa 0: baseline para Module Federation

> **Registro histórico.** Descreve o projeto antes da Federation. O estado atual está no [plano de estudo](PLANO-ESTUDO-MODULE-FEDERATION.md).

Conferência do repositório em 17 de dezembro de 2026. Este registro descreve o ponto de partida antes de adicionar plugins, builds de remote ou carregamento em runtime.

## Versões efetivas

| Pacote | Versão instalada e lockada |
|---|---:|
| `@callstack/repack` | 5.5.1 |
| `@rspack/core` | 1.7.12 |
| `react` | 19.3.0 |
| `react-native` | 0.89.0 |
| `@tanstack/react-query` | 5.108.7 |
| `zustand` | 5.1.0 |

As versões foram lidas em `node_modules` e `package-lock.json`. O projeto não tem `@module-federation/enhanced` nem `@module-federation/runtime` instalados.

## Caminho atual de composição

```mermaid
flowchart TD
  Entry[index.js registra App] --> App[App: providers e roteamento]
  App --> Tabs[MainTabNavigator: abas e sessão]
  Tabs --> Home[HomeScreen local]
  Tabs --> Loja[src/modules/loja: import local]
  Tabs --> Fidelidade[src/modules/fidelidade: import local]
```

`MainTabNavigator.tsx` importa diretamente `LojaModule` e `FidelidadeModule`. As entradas públicas locais estão em `src/modules/loja/index.tsx` e `src/modules/fidelidade/index.tsx`. A Loja recebe sessão e callback do badge; Fidelidade recebe os dados de sessão. `App.tsx` mantém `NavigationContainer`, `SafeAreaProvider` e o `QueryClientProvider`.

Hoje Re.Pack/Rspack produz o bundle do app, mas não há plugin de Federation, configuração de `exposes`/`remotes`, build independente de domínio, manifest ou import remoto. Logo, os domínios são módulos locais organizados por domínio, ainda não remotes.

## Dependências por domínio (primeiro mapa)

| Área | JavaScript/estado observado | Capacidades nativas a considerar no binário host |
|---|---|---|
| Host | React Navigation, sessão Zustand, providers globais, query client | React Native e módulos nativos usados pelo app |
| Loja | React Navigation, TanStack Query para catálogo, Zustand para carrinho | MMKV/Nitro Modules, se usados pelo storage do carrinho |
| Fidelidade | TanStack Query para extrato, Zustand para resgates | MMKV/Nitro Modules, se usados pelo storage de fidelidade |

Validar o mapa de bibliotecas nativas no `package.json`, autolinking e código de storage durante a prova. Federation entrega JavaScript; não instala módulos nativos no app já compilado.

## Próxima sessão: prova mínima em dois builds

1. Confirmar novamente `package.json`, lockfile e versões em `node_modules` antes de mexer em configuração/dependências.
2. Usar a documentação Re.Pack 5.x para `ModuleFederationPluginV2` e confrontar opções com os tipos/código publicados para a versão efetiva 5.5.1. Não usar a API V1/legada nem snippets v4 como se fossem equivalentes.
3. Revisar as dependências declaradas pela documentação: `@module-federation/enhanced` é necessária para o plugin; `@module-federation/runtime` fica para capacidades dinâmicas de runtime, se escolhidas. Conferir peers e compatibilidade antes de instalar.
4. Escolher um componente de demonstração pequeno, configurar um build host e um build remote independentes, e observar o remote sendo resolvido/carregado em runtime. A URL deve funcionar no emulador/dispositivo, não apenas no computador.
5. Registrar os comandos e resultado da execução. Só depois de comprovar o fluxo mínimo, avaliar se a entrada da Loja será o primeiro domínio federado.

Decisões ainda abertas: host de laboratório separado ou app atual como host; remote de demonstração ou entrada pública da Loja; resolução estática ou runtime dinâmica; endereço de desenvolvimento por plataforma. Escolher após revisar os tipos e exemplos compatíveis com 5.5.1.

## Fonte técnica consultada

Em 17 de dezembro de 2026, a página oficial [Re.Pack 5.x: ModuleFederationPluginV2](https://re-pack.dev/api/plugins/module-federation-v2) descreve a geração Module Federation 2.0, lista `@module-federation/enhanced` como dependência, documenta defaults móveis de React/React Native e apresenta `mf-manifest.json` nos exemplos. Essa página é `5.x (latest)`; ela orienta a investigação, mas não prova por si só que cada opção atual exista em 5.5.1. Conferir os tipos e a implementação local/artefatos da versão efetiva antes de copiar configuração.
