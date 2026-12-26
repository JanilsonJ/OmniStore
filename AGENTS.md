# Contexto e objetivo do projeto

OmniStore é um projeto pessoal de estudo e portfólio em React Native e TypeScript. Seu objetivo arquitetural prioritário é aprender, implementar e explicar **Module Federation em aplicações React Native com Re.Pack 5/Rspack**, usando a Loja e a Fidelidade como remotes de um Super App.

Este é um ambiente de estudo, não um produto comercial. Carrinho, pontos, cupons, autenticação e dados da DummyJSON servem para exercitar fluxos técnicos. Não desvie o trabalho para avisos de produto, persistência real ou correções de negócio demonstrativo, a menos que isso bloqueie diretamente o estudo técnico solicitado.

## Estado arquitetural confirmado

- Re.Pack 5 com Rspack está configurado como bundler em `rspack.config.mjs`.
- O código está organizado por domínios em um único repositório: `src/host`, `src/modules/loja` e `src/modules/fidelidade`.
- O host importa os domínios de `host-domains`, um alias que aponta para `src/host/domains/local.tsx` (padrão) ou `federated.tsx` (`OMNISTORE_MODE=federated`).
- **Module Federation 2 está implementado no Android** (desenvolvimento e um teste local de release com remotes em arquivos estáticos, `federation:release:*`), com `ModuleFederationPluginV2` e três remotes: `omnistore_loja`, `omnistore_fidelidade` e `omnistore_demo_remote`. Loja e Fidelidade expõem `./Module` e, para o Início, `./HomeShelf` e `./PointsSummary`; os contratos estão em `src/shared/types`. iOS e distribuição (CDN, assinatura, versionamento de publicação) não foram validados; não os descreva como prontos.
- Remotes, portas e dependências compartilhadas ficam em `federation/config`. Carregue remotes com `loadRemoteModule`, não com `import('remote/Module')`; o motivo está no plano de estudo.
- A separação da Loja e da Fidelidade em remotes é uma meta de estudo autorizada, não uma ideia a ser evitada por falta de necessidade comercial.
- Detalhes da arquitetura futura que ainda não foram decididos devem ser apresentados como opções ou decisões pendentes, nunca como fatos já estabelecidos.

## Orientação para mudanças e explicações

- Priorize os conceitos, passos, artefatos e decisões necessários para aprender Module Federation: host, remote, módulos expostos, resolução e carregamento em runtime, dependências compartilhadas, contratos e execução dos builds.
- Explique a diferença entre organização por domínio, pacotes/workspaces e Module Federation. Re.Pack é o bundler/runtime de integração; sua presença sozinha não significa que há federation.
- Parta da estrutura e dos fluxos que já existem. Proponha uma sequência incremental que produza etapas observáveis e comparáveis; não substitua a arquitetura toda sem necessidade.
- Mantenha as responsabilidades de negócio próximas a cada domínio e defina interfaces pequenas entre host e remotes. O host deve compor os módulos sem depender dos detalhes internos de telas e stores.
- Em React Native, considere explicitamente que os remotes carregam JavaScript, enquanto módulos e capacidades nativas precisam estar incluídos no binário do host. Considere também a necessidade de versões compatíveis e instâncias compartilhadas de React e React Native.
- Ao pesquisar ou recomendar configuração de Re.Pack/Module Federation, consulte documentação atual compatível com a versão instalada no projeto e distinga APIs da versão 5 de exemplos antigos de Re.Pack v4 ou anteriores.
- Regra obrigatória de versão para todas as conversas futuras: antes de recomendar ou editar configuração/dependências, leia `package.json` e o lockfile e, quando instalado, confirme a versão efetiva em `node_modules`. Trate versões efetivas/lockadas como fonte de verdade; o intervalo semver do `package.json` não prova qual versão está sendo executada.
- Para Re.Pack, verifique a documentação da linha major correspondente à versão instalada e indique no texto qual versão/API está sendo usada. Neste projeto, a linha é Re.Pack 5 (`@callstack/repack` declarado como `^5.5.1`, versão instalada observada `5.5.1`): use a documentação 5.x e avalie `ModuleFederationPluginV2`; não copie snippets de v4/v3 sem identificá-los como históricos e demonstrar compatibilidade.
- Para Module Federation, diferencie MF1/plugin legado de MF2 e os plugins V1/V2 do Re.Pack. Não misture `ModuleFederationPluginV2`, `ModuleFederationPlugin` legado, `Federated.importModule`, `remotes` estáticos/dinâmicos ou formatos de manifest sem confirmar qual fluxo a documentação da versão escolhida suporta.
- Para TanStack Query, confirme a major instalada antes de dar exemplos. Este projeto usa Query v5 (`^5.108.7`, instalada `5.108.7` na última conferência): não recomendar APIs de v4 como `contextSharing`, removida em v5. Cite a alternativa v5 adequada ao cenário e deixe explícito quando uma recomendação depender de compartilhar a mesma instância do pacote ou `QueryClient`.
- Para Zustand e demais bibliotecas, também confira major e API instaladas; persistência, hidratação e integração com remotes podem variar conforme storage e versão.
- A documentação `latest` é mutável. Em tarefas futuras, reabra a documentação oficial no momento da decisão, confira changelog/compatibilidade quando necessário e registre a data, versão consultada e versão instalada. Não trate uma pesquisa anterior como garantia permanente.
- Se a versão instalada, documentação e exemplos encontrados divergirem, pare antes da mudança dependente: explique a divergência e investigue a API correta. Não apresente hipótese como instrução pronta para copiar.
- Não bloqueie o objetivo de estudo com argumentos de que o projeto é pequeno, não tem equipes independentes ou não precisa de entrega remota em produção. Essas considerações podem aparecer como contexto/custo, mas não anulam o propósito pedagógico explícito.
- Não invente benefícios ou garantias. Diferencie o que a Federation resolve (builds e carregamento federados em runtime) do que não resolve automaticamente (contratos, ownership, compatibilidade, distribuição, segurança e capacidades nativas).
- Ao revisar documentação, mantenha coerência entre este arquivo e o README: identifique claramente o que já existe e o que é plano futuro.

## Como explicar os temas de estudo

Quem estuda aqui domina React Native e o básico de CLI, mas nunca trabalhou com arquitetura de app grande. Ao criar, alterar ou ajustar algo ligado a um tema de estudo (Federation, Re.Pack, dependências compartilhadas, contratos, release, TanStack Query, Zustand e afins):

- Explique na resposta e registre em [docs/GUIA-DE-ESTUDO.md](docs/GUIA-DE-ESTUDO.md), na mesma mudança.
- Siga a ordem: o que é, que problema resolve, onde está no código, como ver funcionando e onde falha. Termine com "Em uma frase". Omita o item que não se aplica.
- Use linguagem simples, defina o termo técnico na primeira vez e use analogia só quando encurtar a explicação. Não ensine React Native básico.
- Sem enrolação e sem repetição. Só afirme o que foi conferido no código ou no aparelho; marque o que é suposição.

## Próximos passos

A ordem do que falta está em [docs/PLANO.md](docs/PLANO.md). Ao concluir ou mudar uma etapa, atualize a situação dela na mesma mudança.

## Organização atual

- `src/host`: autenticação, composição do app e navegação principal.
- `src/modules/loja`: catálogo, detalhes, carrinho e navegação da Loja.
- `src/modules/fidelidade`: extrato, cupons e navegação de Fidelidade.
- `src/shared`: infraestrutura e tipos usados por mais de um domínio; evite transformá-lo em depósito de regras de negócio.

## UI/UX (implementado; fases 0 a 7)

- Antes de mexer em tela, componente, tema, navegação ou animação, leia [docs/ui-ux/README.md](docs/ui-ux/README.md) e [docs/ui-ux/08-progresso.md](docs/ui-ux/08-progresso.md). Os documentos 01 a 07 são o plano; onde o código divergiu, vale o que o progresso registra.
- Os componentes são próprios, sem biblioteca de UI pronta. Cores, medidas e durações vêm dos tokens de `packages/ui`. Textos de acessibilidade, fonte grande, movimento reduzido e os dois temas fazem parte do componente.
- Reanimated 4.9.0, Worklets 0.15.0, Gesture Handler 3.5.2 e `react-native-svg` 15.16.2 estão em versão exata. Os worklets são gerados pelo `babel.config.js` e a transformação precisa ser a mesma no host e em todos os remotes (`federation/config/rules.mjs`).
- O `@omnistore/ui` fica em `packages/ui`, instalado por `file:` e declarado em `shared`. Ao mudar a API ou o layout dele, suba a versão e publique host e remotes juntos: o host usa a própria cópia mesmo quando o remote pede outra, e só avisa no console.
- O host não conhece telas dos remotes e um remote não importa o outro. O que atravessa a fronteira (cupom, atalho do Início) é dado simples, validado em runtime por quem recebe e consumido uma vez.
- Num remote recém-carregado, adie (`setTimeout`) a navegação disparada em efeito de montagem.
- Mudar `exposes` exige reiniciar os servidores de desenvolvimento.
- Pendências conhecidas: fluidez da transição de produto (29 ms por quadro em release, sem causa isolada), TalkBack sem validação.

## Bibliotecas de estudo

- Use **TanStack Query** (`@tanstack/react-query`) para fluxos que acessam dados remotos, mantendo consultas perto dos respectivos domínios.
- Use **Zustand** quando houver estado de cliente compartilhado entre telas ou que precise persistir. Não replique no Zustand os dados remotos/cache do TanStack Query.
- Mantenha estado efêmero no componente quando não precisar ser compartilhado.
