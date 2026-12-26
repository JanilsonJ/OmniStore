# Plano de estudo e evolução: Module Federation no OmniStore

## Propósito

Este documento guia a evolução do OmniStore como laboratório de arquitetura mobile. O objetivo é aprender por implementação como compor um Super App React Native com **Module Federation**, e como Zustand e TanStack Query se comportam dentro dessa arquitetura.

O projeto não precisa justificar essas tecnologias por uma necessidade comercial. A separação de Loja e Fidelidade em remotes é um objetivo pedagógico explícito. Cada etapa deve, porém, deixar claro qual conceito foi exercitado e qual resultado permite verificá-lo.

## Estado de partida verificado

> Fotografia de 17/12/2026, antes da Federation. O estado atual está em "Resultados no aparelho", na Fase 2.

- Versões efetivas verificadas no ambiente em 17 de dezembro de 2026: React Native `0.89.0`, React `19.3.0`, Re.Pack `5.5.1`, Rspack `1.7.12`, TanStack Query `5.108.7` e Zustand `5.1.0`. O `package.json` declara, respectivamente, `0.89.0`, `19.3.0`, `^5.5.1`, `^1.7.12`, `^5.108.7` e `^5.1.0`; TypeScript está declarado como `^6.0.3`. A versão declarada não substitui a versão efetivamente instalada/lockada.
- `rspack.config.mjs` usa `Repack.defineRspackConfig`, `RepackPlugin` e o loader SWC do Re.Pack.
- `index.js` registra diretamente `App`; não há bootstrap/resolução de scripts remotos.
- `src/host/navigation/MainTabNavigator.tsx` importa `LojaModule` e `FidelidadeModule` como imports locais.
- `src/modules/loja/index.tsx` e `src/modules/fidelidade/index.tsx` são entradas locais naturais para avaliar como módulos expostos.
- `App.tsx` cria a composição global, com `NavigationContainer`, `SafeAreaProvider` e `QueryClientProvider`.
- TanStack Query já atende queries remotas nos domínios. Zustand persiste sessão, carrinho e resgates locais usando MMKV.
- Não existe hoje configuração `ModuleFederationPluginV2`, manifesto de remote, build independente dos domínios ou import remoto. Portanto, a arquitetura atual é um monólito por domínios com Re.Pack como bundler; Federation ainda é plano.

## Regra de compatibilidade de versões

Esta seção existe para evitar que snippets de majors diferentes sejam tratados como intercambiáveis. Deve ser seguida em toda implementação e em futuras conversas sobre este repositório.

1. **Antes de alterar configuração ou dependências**, conferir `package.json`, lockfile (`package-lock.json`) e versão efetiva instalada em `node_modules`. O lockfile/instalação descreve o que roda; uma faixa como `^5.5.1` não garante que `5.5.1` seja a versão resolvida em outro checkout.
2. Consultar a documentação oficial da **mesma major** da versão efetiva. Páginas `latest` podem mudar e devem ser revalidadas na data da decisão. Registrar versão e data usadas no plano/PR/documentação.
3. Para Re.Pack instalado na linha **5.5.x**, consultar docs **Re.Pack 5.x**. O plano considera o `ModuleFederationPluginV2` documentado na API atual do Re.Pack 5, mas a compatibilidade exata de cada opção deve ser confirmada contra a versão instalada antes de codificar.
4. Não transplantar exemplos de Re.Pack v4/v3 para v5 sem identificar a versão de origem e verificar migração. Em especial, nomes de plugin, APIs de import/resolução (`Federated.importModule` versus imports/runtime MF2), forma de declarar `remotes`, runtime plugins e formatos de manifest podem diferir.
5. Identificar também a geração do protocolo: Module Federation 1/integração legada e Module Federation 2 não devem ser misturados silenciosamente. Dizer claramente qual plugin/geração o código usa.
6. Este projeto usa TanStack Query **v5.108.7** no ambiente conferido. Não usar `contextSharing`: essa opção de v4 foi removida no v5. Para remotes, investigar se os builds compartilham a mesma instância compatível de `@tanstack/react-query`/contexto e como o `QueryClient` do host chega aos hooks; documentar e testar a estratégia escolhida antes de recomendá-la.
7. O projeto usa Zustand **v5.1.0** no ambiente conferido. Validar a API de store/persistência/hidratação da major atual e a identidade da instância compartilhada quando o mesmo estado for consumido por mais de um build.
8. Se docs oficiais, versão instalada e exemplo encontrado divergirem, não fornecer o snippet como pronto. Primeiro investigar release notes/tipos/API da versão exata; então registrar a divergência e a solução validada.

Versões são uma fotografia do ambiente, não uma promessa permanente. Ao retomar o estudo após atualizar dependências ou em outra máquina, repetir a conferência.

## Vocabulário que usaremos

| Termo | Significado neste estudo |
|---|---|
| Domínio/módulo local | Código separado por responsabilidade, mas resolvido e empacotado pelo build do app atual. É o estado de Loja e Fidelidade hoje. |
| Host | App React Native instalado que inicializa o runtime nativo, mantém a moldura principal e compõe os módulos. No exercício, OmniStore será o host. |
| Remote/container | Build independente que expõe uma ou mais entradas carregáveis pelo host em runtime. Loja e Fidelidade serão candidatos a remotes. |
| Expose | Caminho público que um remote disponibiliza, por exemplo uma entrada React contendo o navigator do domínio. |
| Manifest/resolução | Metadado e mecanismo usados pelo runtime para localizar o remote e seus arquivos/chunks. A documentação atual do plugin V2 usa `mf-manifest.json` nos exemplos. |
| Dependência compartilhada | Pacote que host e remotes negociam para evitar cópias/incompatibilidades em runtime. Em React Native, React e React Native são especialmente sensíveis. |
| Runtime delivery | Obter e executar código JavaScript do remote depois que o host iniciou. Isso não adiciona código nativo ao binário instalado. |

Module Federation não é sinônimo de pastas por domínio, monorepo, code splitting ou Re.Pack. Re.Pack fornece bundling/runtime e integração específica para React Native; Federation acrescenta containers, exposição, resolução e composição federada.

## Direção de arquitetura proposta

```mermaid
flowchart TB
  Native[Binário iOS/Android]
  Host[OmniStore Host<br/>bootstrap, sessão, abas e providers]
  Loja[Loja Remote<br/>navigator, telas, queries e store da Loja]
  Fidelidade[Fidelidade Remote<br/>navigator, telas, queries e store de Fidelidade]
  Contracts[Contratos pequenos<br/>props e eventos suportados]
  Native --> Host
  Host -->|resolve/carrega em runtime| Loja
  Host -->|resolve/carrega em runtime| Fidelidade
  Contracts -. boundary .- Host
  Contracts -. boundary .- Loja
  Contracts -. boundary .- Fidelidade
```

O host deve continuar responsável pela inicialização nativa, navegação de topo, sessão e decisão de como carregar os domínios. Cada remote deve possuir seu fluxo e expor uma entrada estável, sem exigir que o host conheça suas telas, serviços ou stores internos. A forma exata de compartilhar contratos (tipos copiados, pacote local/workspace, ou outro mecanismo) fica como decisão de implementação a validar; não se deve introduzir um monorepo apenas por antecipação.

## Plano incremental

### Situação das fases (24/12/2026)

| Fase | Situação |
|---|---|
| 0 — Baseline | Concluída, em [ETAPA-0-MODULE-FEDERATION.md](ETAPA-0-MODULE-FEDERATION.md) |
| 1 — Contratos | Concluída |
| 2 — Prova mínima | Concluída no Android |
| 3 — Loja remota | Concluída no Android |
| 4 — Dependências compartilhadas | Parcial: falta testar versões incompatíveis |
| 5 — Fidelidade remota | Concluída no Android |
| 6 — Falhas e versionamento | Parcial: remote fora do ar, recuperação e troca de versão sem reinstalar |
| 7 — Entrega e revisão | Parcial: release federado testado; falta o documento final |

A visão do projeto inteiro está no [plano de desenvolvimento e estudo](PLANO-DE-DESENVOLVIMENTO-E-ESTUDO.md). Este documento é a referência das fases, decisões e resultados da Federation.

#### Release federado no aparelho (25/12/2026)

Host em release (Hermes), Loja e Fidelidade gerados com `--dev false` e servidos como arquivos estáticos pelo computador, via `adb reverse`, no Galaxy Note10+. Re.Pack `5.5.1`, Rspack `1.7.12`. Os comandos estão no [README](../README.md).

| Verificação | Resultado |
|---|---|
| Início, Loja e Fidelidade carregam dos arquivos estáticos | Passou |
| Toast da Loja aparece no host | Passou |
| Cupom vai da Fidelidade para a Loja pelo host | Passou |
| Versão nova só da Loja aparece ao reabrir o app, sem reinstalar | Passou |
| Servidor desligado: os dois blocos do Início falham, o resto funciona | Passou |
| "Tentar novamente" recupera os dois sem reabrir o app | Passou |

O que foi preciso: liberar HTTP para `localhost` na variante release e forçar o Gradle a regerar o bundle (`--rerun`), porque ele não considera `OMNISTORE_MODE` uma entrada da tarefa.

O que o teste mostrou:

- A pasta `build/federation/<remote>/android` já é o artefato publicável: manifest, container e chunks, no caminho que o host pede.
- Não há cache para uso sem servidor: ao reabrir o app com ele desligado, o remote já baixado antes não é usado.
- Os chunks não têm hash no nome. A suposição, não testada, é que publicar com o app aberto pode misturar arquivos de duas versões; uma publicação real pediria uma pasta por versão.

**Não testado:** publicação com o app aberto, rede local ou CDN, tempo de abertura em comparação com o modo local e assinatura dos bundles.

O [plano de UI/UX](ui-ux/README.md), aprovado em 24/12/2026 e implementado no mesmo dia, acrescentou experimentos de federação: um design system compartilhado, animações e gestos escritos dentro de um remote, contratos entre domínios mediados pelo host e dois novos `exposes`. Veja a [arquitetura](ui-ux/06-arquitetura.md) e o [progresso](ui-ux/08-progresso.md).

### Fase 0 — Baseline e mapa de dependências

**Estudar:** diferença entre organização por domínio e federação; pipeline atual de Re.Pack; versões e dependências nativas.

**Trabalho:** registrar estado inicial; desenhar quem importa quem; identificar dependências JS e nativas usadas por cada domínio; guardar a versão efetiva instalada de Re.Pack e os comandos atuais de start/build.

**Concluído quando:** é possível explicar por que os módulos ainda são locais e reproduzir o app antes de qualquer alteração federada.

### Fase 1 — Contratos e limites do host

**Estudar:** host/remote, API pública de módulo, composição e dependência explícita.

**Trabalho:** definir as entradas públicas de Loja e Fidelidade; definir props/callbacks mínimos que o host fornece; manter o host sem import de arquivos internos dos domínios. Avaliar a responsabilidade da navegação: o host é dono das abas; o remote é dono da stack interna. Preservar esse limite como hipótese inicial.

**Decisão a registrar:** quais valores de sessão são necessários por domínio e como o evento do badge da Loja é representado no contrato. Não compartilhar store do host por import direto no remote.

**Decisão (24/12/2026):** a Loja recebe só `onCartCountChange`, e a Fidelidade, só `userId`. O `accessToken` saiu do contrato porque nenhum domínio o usava. Os tipos ficam em `src/shared/types/modules.ts`.

**Concluído quando:** a integração local ainda funciona usando somente as entradas públicas e contratos identificados.

### Fase 2 — Prova mínima do plugin V2 em ambiente controlado

**Estudar:** Module Federation 2, `ModuleFederationPluginV2`, container, `exposes`, `remotes`, manifest, runtime e estratégia de dependências.

**Trabalho:** validar as instruções da documentação 5.x contra a versão efetivamente instalada (`@callstack/repack` 5.5.1 na conferência de 17/12/2026). A documentação atual indica `@module-federation/enhanced` como dependência de instalação do plugin e `@module-federation/runtime` quando forem usadas capacidades de runtime como adicionar remotes dinamicamente. Confirmar requisitos e peer dependencies na documentação/API/release exatas antes de instalar; começar pelo menor conjunto exigido pelo cenário estático. Não presumir que opções descritas na documentação 5.x mais nova já existem em 5.5.1.

Configurar um remote experimental pequeno (pode ser uma tela simples ou a própria entrada da Loja) e um host de laboratório, sem migrar os dois fluxos simultaneamente. Usar nomes únicos de container e `output.uniqueName` conforme a recomendação do plugin. Entender o formato de endereço/manifests para Android emulator, iOS simulator e aparelho físico: `localhost` no computador nem sempre é acessível como localhost pelo dispositivo.

**Concluído quando:** um host de laboratório carrega um componente realmente produzido por outro build e o log/configuração permite rastrear de onde veio.

#### Resultados no aparelho (24/12/2026)

Validado em um Android 12 (arm64) via USB, com Re.Pack `5.5.1`, Rspack `1.7.12` e `@module-federation/enhanced` e `runtime` `2.9.7`. Documentação consultada na mesma data: página do `ModuleFederationPluginV2` 5.x. As fases 3 e 5 foram feitas na sequência.

A prova de 17/12 compilava, mas não abria. Causas encontradas:

| Sintoma | Causa | Correção |
|---|---|---|
| `undefined cannot be used as a constructor` ao abrir | Em desenvolvimento, o `dts` do `enhanced` injeta um plugin que usa `WebSocket` antes de o React Native criá-lo | `dts: false` |
| `RUNTIME-006` em `@tanstack/react-query` | Pacotes compartilhados sem `eager`, com `index.js` importando o `App` de forma síncrona | `eager: true` no host |
| `RUNTIME-006` em `@react-navigation/native`, mesmo com `eager` | O `package.json` interno do pacote não tem versão, e o Rspack deixa de fornecê-lo, só com um aviso | Informar `version` em `shared` |
| Manifest responde 404 | O dev server publica por plataforma | URL com `/android/mf-manifest.json` |
| Com o remote fora do ar, `import()` entrega um módulo vazio | O `guardedRequire` do Re.Pack reporta o erro como fatal em vez de rejeitar a promessa. Pela leitura do runtime, o erro também fica em cache e impediria nova tentativa (não testado) | `loadRemote()` de `@module-federation/runtime` |

Também foi corrigido, sem sintoma isolado: declarar `shared` substitui os padrões do plugin, e React e React Native tinham ficado de fora no host.

| Verificação no aparelho | Resultado |
|---|---|
| Demo, Loja e Fidelidade renderizam a partir dos próprios servidores | Passou |
| Consultas dos remotes usam o `QueryClientProvider` do host | Passou |
| Contador do carrinho chega ao host por callback | Passou |
| Carrinho persiste no MMKV após reabrir o app | Passou |
| Loja fora do ar: só a aba dela falha | Passou |
| "Tentar novamente" recupera a Loja sem reabrir o app | Passou |
| Modo local, sem remotes | Passou |

**Não validado:** iOS, modo federado em release, acesso pela rede local e versões incompatíveis de dependências compartilhadas. O caso de export ausente foi coberto só por teste automatizado.

**Limite conhecido:** o contador da aba Loja só aparece depois que ela é aberta, porque o carrinho pertence ao domínio, que é montado sob demanda. O modo local se comporta igual.

### Fase 3 — Loja como primeiro remote

**Estudar:** exposição de uma aplicação React Native, import assíncrono, `React.lazy`/fallback ou mecanismo compatível recomendado pelo Re.Pack V5, resolução do remote e falha de rede.

**Trabalho:** expor a entrada pública da Loja; produzir o container/manifest em servidor de desenvolvimento; substituir no host o import local por carregamento remoto; preservar temporariamente um modo local de fallback se isso facilitar comparar os dois caminhos durante o estudo. Não copiar a navegação interna para o host.

**Concluído quando:** a aba Loja usa o remote em runtime, o catálogo/carrinho continuam funcionais e é possível distinguir no build/log o host do remote.

### Fase 4 — Dependências compartilhadas e providers

**Estudar:** singleton/eager, negociação de versões, contextos React, identidade do cache e ownership de estado.

#### React e React Native

A documentação atual do `ModuleFederationPluginV2` do Re.Pack diz que ele adiciona `react` e `react-native` como shared, `singleton: true`, `eager: true` por padrão, inclui plugins runtime para resolução mobile e suporta deep imports do React Native. Isso precisa ser conferido no API/tipos do Re.Pack 5.5.1 antes de depender desses defaults; documentação `latest` pode refletir versão posterior. Evitar duplicar configuração mecanicamente sem entender o plugin.

#### TanStack Query

O host atualmente monta um `QueryClientProvider` e cria um único `queryClient`. A meta inicial deve ser que queries de Loja e Fidelidade usem o cache do host quando esse for o comportamento desejado. Em TanStack Query v5, `contextSharing` foi removido; não seguir exemplos de v4 que recomendam essa prop. Primeiro garantir que `@tanstack/react-query` compartilhe a mesma instância compatível entre builds e que o remote renderize abaixo do provider do host. Se a configuração gerar contextos/pacotes distintos, avaliar explicitamente a alternativa suportada em v5: fornecer o `QueryClient` apropriado, ou rever a estratégia de compartilhamento. Evitar dois clients independentes acidentais.

Query keys continuam namespaced por domínio (`loja`, `fidelidade`), e hooks/serviços permanecem dentro de seus remotes. Não mover cache remoto para Zustand.

#### Zustand

As stores da Loja e Fidelidade pertencem inicialmente aos respectivos domínios, pois representam estado de cliente próprio. A store de sessão pertence ao host. O host não deve importar `useCartStore` para obter o badge; a interface pode continuar sendo um callback/evento público, ou evoluir para contrato explícito validado. Se a mesma store precisar ser observada por host e remote, compartilhar o pacote Zustand e definir uma única instância/owner; não criar cópias que parecem iguais mas têm caches em memória separados.

O MMKV e demais módulos nativos usados por um remote precisam existir no binário host. Federation não instala `react-native-mmkv`, Nitro Modules, permissões ou código nativo em runtime. Validar persistência/hidratação no ciclo de montagem do remote, inclusive ao entrar/sair da aba.

**Concluído quando:** cada decisão de compartilhamento tem um teste observável: mesma instância de React, query cache esperado e stores persistidas sem duplicação ou perda inesperada.

### Fase 5 — Fidelidade como segundo remote

**Estudar:** repetição de configuração versus convenções compartilhadas, dois manifests, resolução independente e compatibilidade de releases.

**Trabalho:** expor a entrada Fidelidade; carregar pela aba do host; preservar seu navigator, hooks, serviço e store dentro do domínio. Comparar a configuração com Loja e extrair apenas o que for infraestrutura realmente comum.

**Concluído quando:** as duas abas carregam remotes distintos e o host permanece dono da composição principal.

### Fase 6 — Falhas, ciclo de vida e versionamento

**Estudar:** remote offline, manifest inválido, módulo exposto ausente, incompatibilidade shared, cache local, fallback/rollback e observabilidade.

**Experimentos:** desligar o servidor do remote; alterar temporariamente o nome de um expose; apontar para manifesto inexistente; carregar versão compatível e incompatível em ambiente controlado; entrar e sair repetidamente das abas; comparar carregamento a frio e quente.

**Concluído quando:** cada falha tem comportamento documentado, mensagem/estado reproduzível e uma recuperação compreendida. Como estudo local, não é necessário criar plataforma de deploy ou assinatura de produção nessa fase.

### Fase 7 — Entrega de estudo e revisão

Documentar arquitetura final, comandos por terminal, portas/endpoints por plataforma, dependências shared, contratos, limitações e o que cada experimento demonstrou. Registrar também diferenças entre a configuração local e requisitos de publicação real.

## Decisões iniciais recomendadas e decisões ainda abertas

| Tema | Recomendação inicial | Estado |
|---|---|---|
| Versão do plugin | Re.Pack `ModuleFederationPluginV2`, conforme docs atuais 5.x; confirmar compatibilidade com 5.5.x instalada. | Validado com 5.5.1 |
| Primeiro remote | Loja, por ter entrada e fluxo autocontidos. | Implementado |
| Segundo remote | Fidelidade após validar o primeiro. | Implementado |
| Host ownership | Sessão, navegação de topo, providers globais e carregador. | Baseado no código atual |
| Navegação interna | Mantida no domínio; host controla abas. | Validado no Android |
| TanStack Query | Um cache/provider no host como baseline; compartilhar pacote/contexto adequadamente em v5. | Validado no Android |
| Zustand | Store de sessão no host; stores de carrinho e fidelidade nos respectivos domínios. | Baseline por ownership |
| Dependências nativas | Todas as exigidas pelos remotes incluídas no binário host. | Restrição mobile |
| Resolução do remote | Começar com URL de desenvolvimento conhecida; depois comparar resolução dinâmica/runtime. | URLs fixas na configuração, com carregamento por `loadRemote`; registro dinâmico de remotes ainda não estudado |
| Publicação/OTA | Fora do escopo inicial; estudar depois que os dois remotes locais funcionarem. | Adiado, não descartado |

## Critérios de sucesso do estudo

- Diferenciar claramente bundler, code splitting, monólito modular, workspace e Module Federation.
- Explicar o caminho: host → resolver/manifest → container/remote → expose → componente renderizado.
- Executar host e ao menos dois remotes com builds independentes em desenvolvimento.
- Explicar por que React/React Native são compartilhados e por que capacidades nativas ficam no host.
- Mostrar onde vivem as queries e stores e demonstrar se o cache do TanStack Query é compartilhado conforme projetado.
- Demonstrar um estado local Zustand persistido, seu owner e seu comportamento de hidratação quando o remote monta.
- Reproduzir pelo menos uma falha de resolução/carregamento e explicar o tratamento.
- Manter os domínios substituíveis sem host conhecer suas telas ou regras internas.

## Fora do escopo inicial

- Migração para monorepo/workspaces sem necessidade demonstrada para os builds independentes.
- Infraestrutura de produção para CDN, OTA, assinatura, rollout gradual, rollback automatizado, telemetria e governança de releases.
- Tornar os dados de demonstração transacionais ou criar backend.
- Reescrever navegação, estado ou chamadas de API sem que isso seja necessário para observar um conceito do estudo.

Esses assuntos podem virar etapas futuras de estudo. Não devem ser confundidos com pré-requisitos para aprender o fluxo básico de Federation.

## Fontes consultadas

Fontes consultadas em 17 de dezembro de 2026. Versões efetivas verificadas na mesma data: Re.Pack 5.5.1, Rspack 1.7.12, React Native 0.89.0, React 19.3.0, TanStack Query 5.108.7 e Zustand 5.1.0. Para cada implementação, revalidar documentação e compatibilidade com as versões efetivamente instaladas; a documentação `latest` pode avançar. Os pontos descritos como “documentação atual” são orientação para investigação, não prova de que todo default da página `latest` exista em Re.Pack 5.5.1.

1. [Re.Pack 5 API: ModuleFederationPluginV2](https://re-pack.dev/api/plugins/module-federation-v2) — plugin V2, dependências, defaults mobile, manifest e exemplos host/remote.
2. [Re.Pack 5 API: start](https://re-pack.dev/api/cli/start) e [bundle](https://re-pack.dev/api/cli/bundle) — portas, configuração e flags dos comandos de desenvolvimento/build.
3. [Índice da documentação atual do Re.Pack](https://re-pack.dev/api) — confirma versões documentadas e APIs do runtime.
4. [Tutorial Callstack: Super App com Re.Pack 5](https://www.callstack.com/blog/step-by-step-guide-to-super-app-development) — processo host/mini app e ressalvas sobre produção e binário nativo.
5. [Callstack: quando Module Federation mobile vale a complexidade](https://www.callstack.com/blog/mobile-module-federation-with-re-pack-when-runtime-delivery-is-worth-the-complexity) — fronteira host/remote e seleção de problema adequado.
6. [TanStack Query v5: React Native](https://tanstack.com/query/latest/docs/framework/react/react-native) — integração, AppState, rede e foco de tela.
7. [TanStack Query v5: migração](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) — remoção de `contextSharing` e alternativas de `queryClient`.
8. [TanStack Query: QueryClientProvider](https://tanstack.com/query/latest/docs/framework/react/reference/functions/QueryClientProvider) — provider conecta um client ao contexto da árvore.
9. [Zustand: persist middleware](https://zustand.docs.pmnd.rs/reference/middlewares/persist) — persistência, storage, chaves e hidratação.
10. [Module Federation: documentação oficial](https://module-federation.io/) — conceitos e referência geral do MF2; aplicar exemplos filtrando particularidades do React Native/Re.Pack.
