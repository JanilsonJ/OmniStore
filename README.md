# OmniStore

OmniStore é um projeto pessoal de estudo e portfólio em React Native e TypeScript. O objetivo é praticar arquitetura de Super Apps e aprender, com implementação, três temas relacionados: **Module Federation com Re.Pack 5/Rspack**, **Zustand para estado de cliente** e **TanStack Query para estado de servidor**.

O app usa a API pública DummyJSON e dados locais para simular fluxos. Não é um produto comercial nem depende de backend próprio; esses fluxos existem para dar contexto aos exercícios de arquitetura e gerenciamento de estado.

## Objetivos de estudo

- Entender como um host React Native carrega módulos remotos com Module Federation.
- Separar gradualmente Loja e Fidelidade em builds/remotes independentes, expondo entradas públicas e carregando-as no host em runtime.
- Praticar Zustand para estado de cliente que precisa ser compartilhado entre telas ou persistido localmente.
- Praticar TanStack Query para requisições, cache, sincronização e estados de dados remotos.
- Aprender como esses limites e bibliotecas se relacionam: o host fornece composição e capacidades globais; cada domínio mantém sua lógica e consultas; os remotes usam contratos explícitos.
- Comparar a arquitetura local atual com a arquitetura federada em etapas pequenas e observáveis.

## Estado atual

- **Bundler:** Re.Pack 5 com Rspack está configurado.
- **Module Federation:** Loja e Fidelidade são remotes MF2, cada um com o próprio build, carregados pelo host em runtime. Validado em um aparelho Android em desenvolvimento e em release, com os remotes servidos como arquivos estáticos pelo computador; iOS e distribuição em produção não foram testados.
- **Host:** autenticação, composição do app e navegação principal em `src/host`.
- **Início:** composto pelo host com um bloco de cada remote (`HomeShelf` e `PointsSummary`), que carregam e falham separadamente.
- **Loja:** catálogo paginado, busca, filtros, produto, carrinho com cupom, revisão e confirmação simulada, em `src/modules/loja`.
- **Fidelidade:** saldo, extrato consultado na DummyJSON, cupons e resgates locais por conta, em `src/modules/fidelidade`.
- **Interface:** design system próprio em `packages/ui` (`@omnistore/ui`), compartilhado entre host e remotes, com tema claro e escuro, Reanimated e Gesture Handler.
- **Estado remoto:** TanStack Query está instalado e usado nos fluxos remotos.
- **Estado de cliente:** Zustand está instalado e usado para sessão, carrinho e estado local de fidelidade.

O mesmo host roda de dois modos, escolhidos por `OMNISTORE_MODE`:

| Modo | De onde vêm Loja e Fidelidade | Uso |
|---|---|---|
| `local` (padrão) | Do bundle do host, sem Federation | `npm start` e bundle de release |
| `federated` | De remotes carregados em runtime | `npm run federation:host` e `federation:release:install` |

```mermaid
flowchart LR
  Host[Host :8081<br/>sessão, abas, QueryClient] -->|mf-manifest.json| Loja[omnistore_loja :9002]
  Host -->|mf-manifest.json| Fidelidade[omnistore_fidelidade :9003]
  Host -->|mf-manifest.json| Demo[omnistore_demo_remote :9001]
```

## Organização do código

- `src/host`: autenticação, sessão, provedores globais e navegação/composição do app.
- `src/modules/loja`: telas, navegação, serviços, consultas, tipos e store da Loja.
- `src/modules/fidelidade`: telas, navegação, serviços, consultas, tipos e store de Fidelidade.
- `src/host/domains`: escolhe entre os domínios locais e os federados (alias `host-domains`).
- `src/host/federation`: carregamento de remotes, com espera, falha isolada e nova tentativa.
- `federation`: configuração dos remotes, portas e dependências compartilhadas.
- `src/shared`: utilitários e contratos realmente compartilhados; regras específicas permanecem nos domínios.

## Direção de estudo

Para entender a arquitetura em linguagem simples, comece pelo [guia de estudo](docs/GUIA-DE-ESTUDO.md).

O planejamento detalhado, com fases, decisões abertas, critérios de conclusão e referências, está em [docs/PLANO-ESTUDO-MODULE-FEDERATION.md](docs/PLANO-ESTUDO-MODULE-FEDERATION.md).

As versões das dependências e as regras para escolher documentação/snippets compatíveis estão registradas nesse plano. Em conversas futuras, confira primeiro as versões efetivamente instaladas e use documentação da mesma major; exemplos de outra major devem ser identificados e validados antes de qualquer mudança.

Do plano de Federation, as fases 0 a 3 e 5 foram concluídas no Android, e o modo federado em release foi testado. As próximas etapas são:

1. Testar versões incompatíveis de dependências compartilhadas e exports ausentes no aparelho.
2. Escrever a documentação final de arquitetura, contratos e limitações.
3. Validar no iOS.

## UI/UX e design system

O redesenho está implementado (fases 0 a 7 do [roteiro](docs/ui-ux/07-roteiro.md)). O que foi feito, verificado e o que continua sem validação está no [progresso](docs/ui-ux/08-progresso.md). As capturas abaixo são do app em um Note10+.

| Início | Loja fora do ar | Fonte 2,0 |
|---|---|---|
| ![Início com um bloco de cada remote](docs/ui-ux/img/fase-6/1-inicio.jpg) | ![Só o bloco da Loja indisponível](docs/ui-ux/img/fase-6/2-loja-fora.jpg) | ![Fidelidade com fonte 2,0](docs/ui-ux/img/fase-7/1-fonte-2.jpg) |

O que o redesenho ensinou sobre Federation:

- Um estado global de interface (toast, barra de abas) só funciona entre builds se o pacote que o guarda estiver em `shared` como singleton.
- Worklets de um remote só rodam se a transformação de código for a mesma no host e em todos os remotes.
- Num remote recém-carregado, uma navegação disparada em efeito de montagem precisa ser adiada, ou o navegador a desfaz.
- Uma mudança de layout no pacote compartilhado pode quebrar um remote antigo: publique host e remotes juntos.

## Conceitos de estado no projeto

- **TanStack Query:** fonte de verdade para dados remotos obtidos da DummyJSON; as query keys e hooks ficam junto ao domínio que consulta os dados.
- **Zustand:** estado de cliente, como sessão, carrinho local e resgates locais, quando compartilhamento entre componentes ou persistência é útil.
- **Estado local React:** valores efêmeros de uma tela/componente que não precisam ser compartilhados não devem virar store global.
- Não copie para Zustand dados remotos que já são mantidos no cache do TanStack Query.
- No estudo de Federation, decida e documente se cada estado/contexto pertence ao host ou a um remote. Evite criar stores duplicadas acidentalmente entre builds; valide compartilhamento e ciclo de vida no runtime.

## React Native e Module Federation

Module Federation permite que builds separados exponham módulos que outro build pode carregar em runtime. No OmniStore, o app nativo instalado é o host, e Loja e Fidelidade são remotes JavaScript.

Em React Native, Federation não instala código nativo depois que o app foi publicado. As bibliotecas nativas requeridas pelos remotes precisam estar disponíveis no binário do host. React e React Native também precisam manter versões e instâncias compatíveis entre os builds.

## Tecnologias

- React Native e TypeScript.
- Re.Pack 5 com Rspack como bundler e base para o estudo de Module Federation.
- TanStack Query para estado de servidor e cache remoto.
- Zustand para estado de cliente compartilhado/persistido.
- MMKV como adaptador de persistência local do Zustand.
- DummyJSON como API pública de estudo: [dummyjson.com](https://dummyjson.com/).
- React Navigation para navegação.

## Requisitos

- Node.js 22.11 ou superior.
- Dependências e ambiente nativo do React Native configurados para Android ou iOS.
- Xcode e CocoaPods para executar no iOS.

## Instalação e execução atual

Instale as dependências:

```sh
npm install
```

Inicie o servidor de desenvolvimento Re.Pack:

```sh
npm start
```

Em outro terminal, instale e abra o app Android:

```sh
npm run android
```

O script `android` não inicia um servidor junto com a instalação; deixe `npm start` ativo em outro terminal. No iOS, use `npm run ios`. Após instalar ou alterar dependências nativas, instale os pods em macOS com `cd ios && pod install`.

### Modo federado (Android)

Com o app instalado e o aparelho ou emulador conectado, abra um terminal para cada comando:

```sh
npm run federation:loja        # porta 9002
npm run federation:fidelidade  # porta 9003
npm run federation:demo        # porta 9001 (opcional)
npm run federation:host        # porta 8081; também executa o adb reverse
```

Depois, abra ou recarregue o app. Para ver a falha isolada, encerre o servidor da Loja, reabra o app e entre na aba: só ela fica indisponível, e "Tentar novamente" a recupera quando o servidor volta. Em desenvolvimento, o LogBox aparece por cima e pode ser fechado.

Para usar a rede local em vez de `adb reverse`, defina `OMNISTORE_REMOTE_HOST` com o IP do computador em todos os terminais. Isso expõe os servidores na rede e não foi testado.

Os builds de desenvolvimento de cada parte são gerados com `npm run federation:build:host`, `:loja`, `:fidelidade` e `:demo`. Os scripts `federation:*` usam PowerShell.

### Modo federado em release (Android)

É um teste local, sem loja de aplicativos: o APK é instalado pelo cabo, assinado com a chave de debug, e o computador faz o papel do servidor de arquivos.

```sh
npm run federation:release:build    # gera os remotes em produção, em build/federation
npm run federation:release:serve    # em outro terminal: portas 9002 e 9003
npm run federation:release:install  # adb reverse e instalação do host em release
```

Para publicar uma versão nova de um remote sem reinstalar o app, gere só ele (`npm run federation:release:build -- -Remote loja`) e reabra o app.

- O release bloqueia HTTP. `android/app/src/release` libera apenas `localhost`.
- Sem o servidor, ou sem o `adb reverse` (que se perde ao desconectar o cabo), Loja e Fidelidade ficam indisponíveis. Um remote já baixado não é reaproveitado ao reabrir o app.
- O app executa o JavaScript que responder em `localhost:9002` e `:9003`, sem assinatura nem verificação de integridade. Outro app do aparelho que ocupasse essas portas sem o `adb reverse` ativo seria executado. Serve para estudo, não para distribuição.
- A demonstração MF2 do Perfil só existe em desenvolvimento.

Para voltar ao release local, force a geração do bundle, senão o Gradle reaproveita o federado:

```sh
cd android
./gradlew :app:createBundleReleaseJsAndAssets --rerun :app:installRelease
```

## Verificações

```sh
npm run lint
npx tsc --noEmit
npm test
```

## Referências para o estudo

- [Documentação oficial do Re.Pack](https://re-pack.dev/), incluindo Module Federation 2 e runtime client.
- [Tutorial da Callstack: Super App com Re.Pack 5](https://www.callstack.com/blog/step-by-step-guide-to-super-app-development).
- [TanStack Query: React Native](https://tanstack.com/query/latest/docs/framework/react/react-native).
- [Zustand: documentação](https://zustand.docs.pmnd.rs/).
