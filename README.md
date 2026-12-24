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
- **Module Federation:** Loja e Fidelidade são remotes MF2, cada um com o próprio build, carregados pelo host em runtime. Validado em um aparelho Android em modo de desenvolvimento; iOS e distribuição em produção não foram testados.
- **Host:** autenticação, composição do app e navegação principal em `src/host`.
- **Loja:** catálogo e busca DummyJSON, detalhe do produto, carrinho local e navegação em `src/modules/loja`.
- **Fidelidade:** histórico consultado na DummyJSON, cupons e resgates locais em `src/modules/fidelidade`.
- **Estado remoto:** TanStack Query está instalado e usado nos fluxos remotos.
- **Estado de cliente:** Zustand está instalado e usado para sessão, carrinho e estado local de fidelidade.

O mesmo host roda de dois modos, escolhidos por `OMNISTORE_MODE`:

| Modo | De onde vêm Loja e Fidelidade | Uso |
|---|---|---|
| `local` (padrão) | Do bundle do host, sem Federation | `npm start` e bundle de release |
| `federated` | De remotes carregados em runtime | `npm run federation:host` |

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

O planejamento detalhado, com fases, decisões abertas, critérios de conclusão e referências, está em [docs/PLANO-ESTUDO-MODULE-FEDERATION.md](docs/PLANO-ESTUDO-MODULE-FEDERATION.md).

As versões das dependências e as regras para escolher documentação/snippets compatíveis estão registradas nesse plano. Em conversas futuras, confira primeiro as versões efetivamente instaladas e use documentação da mesma major; exemplos de outra major devem ser identificados e validados antes de qualquer mudança.

As fases 0 a 3 e 5 foram concluídas no Android. As próximas etapas são:

1. Testar versões incompatíveis de dependências compartilhadas e exports ausentes no aparelho.
2. Servir os remotes como arquivos estáticos e testar o modo federado em release.
3. Validar no iOS.

## Plano de UI/UX e design system (em implementação)

O redesenho do app está planejado e documentado em [docs/ui-ux/](docs/ui-ux/README.md): diagnóstico do app atual, design system próprio (`omni-ui`), mockups, barra de abas flutuante, transições e roteiro. A direção visual e as decisões principais foram definidas em 24/12/2026. **No código existe só o que as provas de federação exigiram**: o pacote `@omnistore/ui` (tokens, `Text`, `Button`, `Icon` e toast), compartilhado entre host e remotes, e Reanimated, Gesture Handler e SVG. As telas continuam as antigas; a imagem abaixo é o desenho proposto, não o app. Veja o [progresso](docs/ui-ux/08-progresso.md).

![Telas propostas da Loja](docs/ui-ux/img/telas-loja.png)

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

Os builds de cada parte são gerados com `npm run federation:build:host`, `:loja`, `:fidelidade` e `:demo`. Os scripts `federation:*` usam PowerShell.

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
