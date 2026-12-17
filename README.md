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
- **Module Federation:** ainda não implementado. Loja e Fidelidade são atualmente módulos locais incluídos no bundle do app; ainda não são remotes.
- **Host:** autenticação, composição do app e navegação principal em `src/host`.
- **Loja:** catálogo e busca DummyJSON, detalhe do produto, carrinho local e navegação em `src/modules/loja`.
- **Fidelidade:** histórico consultado na DummyJSON, cupons e resgates locais em `src/modules/fidelidade`.
- **Estado remoto:** TanStack Query está instalado e usado nos fluxos remotos.
- **Estado de cliente:** Zustand está instalado e usado para sessão, carrinho e estado local de fidelidade.

O fato de Re.Pack estar configurado não significa que exista Federation: a configuração atual ainda não declara módulos expostos/remotes nem faz carregamento federado em runtime.

## Organização do código

- `src/host`: autenticação, sessão, provedores globais e navegação/composição do app.
- `src/modules/loja`: telas, navegação, serviços, consultas, tipos e store da Loja.
- `src/modules/fidelidade`: telas, navegação, serviços, consultas, tipos e store de Fidelidade.
- `src/shared`: utilitários e contratos realmente compartilhados; regras específicas permanecem nos domínios.

## Direção de estudo

O planejamento detalhado, com fases, decisões abertas, critérios de conclusão e referências, está em [docs/PLANO-ESTUDO-MODULE-FEDERATION.md](docs/PLANO-ESTUDO-MODULE-FEDERATION.md).

As versões das dependências e as regras para escolher documentação/snippets compatíveis estão registradas nesse plano. Em conversas futuras, confira primeiro as versões efetivamente instaladas e use documentação da mesma major; exemplos de outra major devem ser identificados e validados antes de qualquer mudança.

1. Definir as entradas públicas e contratos entre o host e cada domínio.
2. Federar a Loja primeiro como remote, entendendo exposição, resolução, carregamento em runtime e dependências compartilhadas.
3. Avaliar como contexto global, especialmente a sessão e o `QueryClientProvider`, é disponibilizado aos remotes sem duplicar instâncias.
4. Federar Fidelidade como segundo remote e comparar os limites/configurações com a Loja.
5. Exercitar cenários de carregamento e falha e registrar o que pertence ao host, ao remote e ao runtime.
6. Ao longo das etapas, justificar o papel de Zustand e TanStack Query: estado de cliente compartilhado/persistido em Zustand; dados remotos e cache em TanStack Query.

Esta sequência é um plano; não descreve implementação já concluída. Re.Pack/Federation, Zustand e TanStack Query são objetivos de estudo explícitos do projeto, não funcionalidades que precisam justificar adoção comercial.

## Conceitos de estado no projeto

- **TanStack Query:** fonte de verdade para dados remotos obtidos da DummyJSON; as query keys e hooks ficam junto ao domínio que consulta os dados.
- **Zustand:** estado de cliente, como sessão, carrinho local e resgates locais, quando compartilhamento entre componentes ou persistência é útil.
- **Estado local React:** valores efêmeros de uma tela/componente que não precisam ser compartilhados não devem virar store global.
- Não copie para Zustand dados remotos que já são mantidos no cache do TanStack Query.
- No estudo de Federation, decida e documente se cada estado/contexto pertence ao host ou a um remote. Evite criar stores duplicadas acidentalmente entre builds; valide compartilhamento e ciclo de vida no runtime.

## React Native e Module Federation

Module Federation permite que builds separados exponham módulos que outro build pode carregar em runtime. No OmniStore, o app nativo instalado será o host e os módulos de domínio serão candidatos a remotes JavaScript.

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

Os comandos acima descrevem a execução atual do app local. Quando os remotes forem implementados, documentaremos os comandos e servidores adicionais necessários para executar host e remotes.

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
