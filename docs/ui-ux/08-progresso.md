# Progresso da implementação

Registro para retomar o trabalho em outra sessão. O plano está no [roteiro](07-roteiro.md); [voltar ao índice](README.md).

## Situação

| Fase | Situação |
| --- | --- |
| 0. Linha de base | Concluída em 24/12/2026 |
| 1. Provas de federação | Concluída em 24/12/2026; aguarda a conferência do autor |
| 2. Fundamentos e casca | Concluída em 24/12/2026 |
| 3. Acesso e perfil | Concluída em 24/12/2026 |
| 4. Loja | Concluída em 24/12/2026 |
| 5. Fidelidade | Concluída em 24/12/2026 |
| 6. Início federado | Concluída em 24/12/2026 |
| 7. Qualidade | Feita em 24/12/2026, com itens sem validação |

## Ambiente de referência

- Galaxy Note10+ (SM-N975F), Android 12, arm64, 1440 × 3040, densidade 560, via USB.
- Configuração do aparelho antes dos testes, para restaurar: tema **escuro**, fonte **0,9**, escalas de animação **1.0**, rotação automática **ligada**, navegação por **três botões**.
- Versões: React Native 0.89.0, React 19.3.0, Re.Pack 5.5.1, Rspack 1.7.12, TanStack Query 5.108.7, Zustand 5.1.0, Node 22.14.0.

## Fase 0: linha de base

**Feito:** capturas do app anterior ao redesign em [`img/linha-de-base/`](img/linha-de-base/): claro (Início, Login, Cadastro), escuro (todas as telas) e paisagem (Início, catálogo, produto e Login com fonte 0,9, 1,3 e 2,0).

**Verificado:** `tsc`, `lint` e 3 testes passando antes de qualquer mudança. Os dois itens "prováveis" do [diagnóstico](01-diagnostico.md) foram confirmados.

**Problemas encontrados além do diagnóstico:**

- Campos de Login e Cadastro sem placeholder visível no tema escuro.
- O app fecha quando o Android recria a tela (mudança de fonte).

**Pendente:** as capturas claras de catálogo, produto, carrinho e Fidelidade não foram tiradas. Pelo código, o app força cores claras; a diferença esperada está nos diálogos e nos placeholders.

## Fase 1: provas de federação

**Feito:**

- Pacote `@omnistore/ui` em `packages/ui`: tokens, `useTheme`, `Text`, `Button`, `Icon` e toast com `FeedbackHost`.
- "Adicionar ao carrinho" usa o toast, com "Ver carrinho", no lugar do `Alert`.
- Reanimated 4.9.0, Worklets 0.15.0, Gesture Handler 3.5.2, `react-native-svg` 15.16.2 e `@callstack/repack-plugin-reanimated` 5.5.1, em versão exata, declarados em `shared`.
- Transformação única para host e remotes em `federation/config/rules.mjs`: `babel-swc-loader`, porque o `builtin:swc-loader` anterior não aplicava o plugin dos worklets.
- Efeito de toque no cartão do catálogo (worklet escrito na Loja), arrasto que dispensa o toast e sonda `[Loja worklet]`, só em desenvolvimento.
- Correção do fechamento do app na mudança de fonte (`RNScreensFragmentFactory` na `MainActivity`).

**Resultado das provas no Note10+:**

| Prova | Resultado | Captura |
| --- | --- | --- |
| Toast do remote **sem** `shared` | Produto entra no carrinho e nenhum toast aparece | [1](img/fase-1/1-sem-shared.jpg) |
| Toast do remote **com** `shared` | Aparece no host; "Ver carrinho" abre o carrinho | [2](img/fase-1/2-com-shared-toast.jpg) |
| Remote pede `@omnistore/ui` ^0.2.0 e o host tem 0.1.0 | Aviso de versão no console; o host usa a própria cópia; a chamada da API nova dá `TypeError` e a aba mostra "Loja indisponível", com o resto funcionando | [3](img/fase-1/3-versao-diferente.jpg) |
| Worklet escrito na Loja, vinda do remote | `runtime=UI worklet=true`, em thread diferente da JavaScript; o código está no chunk do remote e não no bundle do host | [4](img/fase-1/4-worklet-press.jpg) |

O experimento de versão usou um build temporário da Loja, desfeito depois.

**O que a prova de versão ensina:** `singleton` com versão incompatível não impede o carregamento, só avisa. A falha aparece quando o remote usa o que o host não tem. O `ErrorBoundary` segurou porque o erro ocorreu durante a renderização do módulo; a mesma chamada dentro de um `onPress` não seria capturada por ele.

**Também verificado:** `tsc`, `lint` e 3 testes; APK de debug nos modos local e federado; release no modo local (catálogo, efeito de toque e toast, sem servidor); SVG; arrasto longo dispensa o toast e arrasto curto não; mudança de fonte 0,9 → 1,3 → 0,9 com o app aberto, sem fechar; sair da conta remove o toast.

**Revisão (subagente que não escreveu o código):** nenhum defeito grave. Corrigidos: toast com ação preso com leitor de tela (ganhou "Fechar" e é removido ao sair da conta), literais no `Button` e documentos desatualizados.

**Não verificado:**

- TalkBack: o anúncio do toast e o botão "Fechar".
- Fluidez da entrada, da saída e do arrasto do toast, e o efeito de toque com o dedo.
- Gesto escrito dentro de um remote: o arrasto testado é do `omni-ui`. Fica para a Fase 4.
- iOS e modo federado em release.
- `Button` no aparelho: é exportado, mas nenhuma tela o usa. Entra na Fase 2 junto com o tema das telas, porque as atuais são sempre claras.

**Problemas e riscos em aberto:**

- Reanimated 4.9.0 e Worklets 0.15.0 tinham um dia de publicados na instalação. Funcionaram, mas sem histórico de uso.
- Gesture Handler 3.5.2 não declara suporte ao React Native 0.89. Compilou e o arrasto funcionou; o resto da API não foi testado.
- `npm audit`: 4 vulnerabilidades (2 altas, 2 moderadas) no parser de CSS do `react-native-svg`, usado só em `react-native-svg/css`, que o app não importa. A correção sugerida rebaixa o SVG para a versão 10; não foi aplicada.
- O toast ainda não usa as curvas de [movimento](05-movimento.md), e a posição dele assume a altura da barra atual.
- `announceForAccessibility` consta como obsoleto no Android 16; conferir na Fase 7.
- O `@omnistore/ui` está em 0.2.0. Em versões 0.x, `^` trava a minor: remote e host precisam subir juntos.

## Fase 2: fundamentos e casca

O autor avisou que não estaria disponível e pediu para seguir tomando as decisões recomendadas; as fases 2 a 7 seguem assim.

**Feito:** Manrope como asset nativo; tokens de tipo, curvas e molas; os 36 ícones; `Screen`, `AppBar`, `SegmentedControl`; barra flutuante do host (deslizante ou expansível, fixa ou encolhendo); quatro abas com Perfil; preferências persistidas; transições de aba e pilha; `formatMoney`. `@omnistore/ui` 0.3.0.

**Verificado no Note10+:** pílula nas 4 abas; as 4 combinações da barra; preferência mantida após reabrir; barra escondida em produto, carrinho e com teclado; toast; fonte 2,0; paisagem; modo federado, demonstração MF2 pelo Perfil e Loja fora do ar com o resto funcionando. Capturas em [`img/fase-2/`](img/fase-2/).

**Decisões:**

- O app fica forçado em tema claro até a Fase 3, que traz a escolha de tema.
- Contrato novo `onFocusModeChange`; a Loja volta para `false` ao desmontar.
- Carrinho no `AppBar`; "Sair" no Perfil; a demonstração MF2 deixou de ser uma quinta aba.
- Abrir o carrinho remove o toast pendente, para não cobrir o botão de finalizar.

**Revisão:** a Manrope não era registrada no `MainApplication` (o relatório do implementador dizia o contrário); o inset mudava em telas de foco e podia deslocar a lista; faltava voltar ao topo ao tocar na aba ativa; o toast cobria o rodapé do carrinho. Os quatro foram corrigidos.

**Não verificado:** fluidez da pílula, das transições e do encolher; TalkBack na barra; "Remover animações"; Android 7 a 8.1, que só distingue dois pesos de fonte; telas largas.

## Fase 3: acesso e perfil

**Feito:** `TextField`, `FormScreen`, `BottomSheet`, `Card`, `ListItem` e `Button` com tom de perigo e ícone; Login, Cadastro e Perfil redesenhados; tema Sistema, Claro ou Escuro persistido. `@omnistore/ui` 0.4.0.

**Verificado no Note10+ (modo local):** validação inline e foco no primeiro campo inválido; "Próximo" e "Concluir" do teclado; erro de senha errada; conta de demonstração; Login em paisagem e com fonte 2,0, rolando até o fim; troca de tema com o app aberto e mantida após reabrir; painel de saída fechando no Voltar e no arrasto. Capturas em [`img/fase-3/`](img/fase-3/).

**Decisões:** validação só no envio; "Sobrenome" opcional; usuário sem espaços; o painel arrasta só pelo cabeçalho; o botão do Cadastro rola com o conteúdo, diferente do mockup, para caber em paisagem e fonte 2,0; o teclado fecha no envio.

**Não verificado:** TalkBack (rótulos, anúncio dos erros, painel); tremor do erro e mola do painel; um possível clarão na abertura quando o tema escolhido difere do sistema.

**Pendências conhecidas:** com o tema escuro, Início, Loja e Fidelidade ainda têm cores claras fixas até as fases 4 a 6; os ícones da barra de navegação do Android podem não acompanhar a troca de tema (conferir na Fase 7); o ícone do botão secundário fica solto quando o texto quebra com fonte 2,0.

## Fase 4: Loja

**Feito:** preço com desconto em uma função pura; grade paginada com `useInfiniteQuery`; busca, chips, filtros e ordenação; produto com imagem compartilhada e voo ao carrinho; carrinho com stepper, arrasto para remover (gesto escrito no remote) e "Desfazer"; revisão e confirmação; skeleton, vazio e erro. Nenhum `Alert` no fluxo. Contrato novo `onOpenHome`. A sonda `workletProbe` saiu. `@omnistore/ui` 0.5.0.

**Verificado no Note10+:** catálogo, paginação, filtro, busca, compra completa, arrasto curto e longo, "Desfazer", Voltar após confirmar; o mesmo fluxo no modo federado. Em release, a imagem compartilhada sai do cartão e volta, quadro a quadro ([captura](img/fase-4/6-imagem-compartilhada.jpg)).

**Desempenho medido:** em release, 5 idas e voltas ao produto deram 262 quadros, 33% fora do prazo, mediana de 22 ms e percentil 90 de 31 ms (60 Hz pede 16,7 ms). A transição não salta, mas não é lisa. A meta "sem salto" está atendida pela imagem; o custo por quadro não foi otimizado.

**Decisões:** ordenar por preço é feito no app, baixando os 194 produtos, porque o servidor ordena pelo preço sem desconto; o total é arredondado por linha, como na DummyJSON; categorias traduzidas em lista fixa; tocar numa sugestão busca o título e limpa a categoria; arrasto só para a esquerda.

**Revisão:** corrigidos a sugestão que podia dar resultado vazio, a grade que sumia ao filtrar e o rótulo errado durante a paginação.

**Pendente:** o título que encolhe ao rolar e o crossfade da grade (documento 05); a paginação pode parar se o fim da lista for alcançado durante uma atualização.

**Não verificado:** fluidez percebida do voo, do arrasto, do confete e da cascata; TalkBack; "Remover animações".

## Fase 5: Fidelidade

**Feito:** telas refeitas com saldo em contagem (worklet escrito no remote), "Extrato | Meus cupons", bilhetes de cupom, resgate em painel com selo; cupom mediado pelo host até o carrinho, com validação em runtime do que vem do outro build. `@omnistore/ui` 0.6.0.

**Verificado no Note10+:** resgate, saldo atualizado, "Usar na Loja", desconto no carrinho e na revisão (R$ 8,94 − R$ 0,89 = R$ 8,05); a mesma troca entre os dois remotes no modo federado; "Trocar" abrindo os cupons mesmo sem a Fidelidade ter sido carregada. Capturas em [`img/fase-5/`](img/fase-5/).

**Contrato:** `onUseCoupon`, `coupon`, `onCouponReceived`, `onOpenCoupons`, `showCoupons`, `onCouponsShown` e `userId` na Loja. O cupom leva só código, desconto, mínimo e categorias; a Loja recusa o que não conhece.

**Decisões:** frete grátis aparece aplicado sem mudar o total, porque não há frete; o cupom sai do carrinho depois do pedido e continua em "Meus cupons"; pertence à conta que o aplicou.

**Corrigido de antes:** resgates e pontos eram compartilhados entre contas e o resgate podia passar do saldo. Os resgates salvos antes desta fase são descartados, porque não diziam de quem eram.

**Revisão:** no modo federado, "Trocar" não abria os cupons na primeira visita; uma regra nova dentro do desconto era ignorada. Os dois foram corrigidos.

**Limitações:** um resgate vale usos ilimitados; os itens do carrinho ainda são compartilhados entre contas.

**Não verificado:** fluidez da contagem e do selo, TalkBack, "Remover animações".

## Fase 6: Início federado

**Feito:** dois exposes novos, `omnistore_loja/HomeShelf` e `omnistore_fidelidade/PointsSummary`, compostos pelo host com saudação e busca. Cada bloco tem espera, erro e nova tentativa próprios. Atalhos do Início vão para a Loja pelo contrato `StoreRequest`, validado em runtime. O contador do carrinho aparece sem a aba Loja ter sido aberta.

**Verificado no Note10+, modo federado:** com o servidor da Loja desligado, o saldo carrega e só o bloco da Loja mostra erro; ligando o servidor, "Tentar novamente" baixa o remote sem reiniciar o app. Categoria, produto, busca e carrinho abrem no lugar certo com a Loja nunca montada. Capturas em [`img/fase-6/`](img/fase-6/).

**Aprendizado de federation:** num remote recém-carregado, um `navigate()` dentro de efeito de montagem é desfeito pelo estado inicial do navegador; a navegação precisa ser adiada um ciclo. Só aparece no modo federado. Mudar `exposes` exige reiniciar os servidores.

**Compatibilidade:** um remote publicado antes desta fase deixa o bloco do Início em erro e as abas funcionando; os atalhos só abrem a aba. Depois de publicar um remote novo é preciso reiniciar o app, porque o manifest fica em cache (deduzido do runtime, não testado).

**Decisões:** `{screen: 'search'}` e `onRequestReceived` no contrato; produto aberto pelo Início entra com fade, sem imagem compartilhada, e "Voltar" leva ao catálogo; "Ver todos" abre o catálogo por relevância; um atalho não atendido é descartado ao sair da aba.

**Riscos:** os dois remotes passaram a ser baixados na abertura do app; o custo não foi medido.

**Não verificado:** fluidez da cascata e da troca do skeleton pelo conteúdo, TalkBack, fonte grande e paisagem no Início.

## Fase 7: Qualidade

**Feito:** arranjo para fonte grande (cartão de saldo, cupom no carrinho, toast, atalhos); trilho lateral a partir de 600 dp; título da Loja que encolhe e crossfade da grade; fim da lista lembrado durante uma atualização; ícones da barra de navegação acompanhando o tema; tema salvo aplicado antes do JavaScript; anúncio do toast por região viva no Android; rótulos de acessibilidade. `@omnistore/ui` 0.7.0. Exige APK novo (mudou Kotlin).

**Verificado no Note10+ (release, modo local):** fonte 2,0; paisagem com trilho, que some em produto, carrinho e revisão; título encolhendo; troca Claro, Escuro e Sistema, com o app aberto e pelo sistema, com os ícones certos; imagem compartilhada na ida e na volta. Modo federado (debug): Início, Loja, "Trocar" até os cupons e giro com o app aberto. Capturas em [`img/fase-7/`](img/fase-7/).

**Desempenho: não melhorou.** Produto, ida e volta, em release: mediana de 29 ms, e 72 a 88% dos quadros fora do prazo de 16,7 ms. O commit anterior, medido no mesmo dia e com o mesmo roteiro, deu 26 a 29 ms e 44 a 68%. A Fase 4 havia medido 22 ms e 33% em outro momento. A amostra é pequena e o aparelho estava em uso e com rede irregular, então não dá para afirmar regressão; também não dá para descartar. Uma tentativa de reduzir nós animados no crossfade e outra revertendo as telas da Loja não mudaram a mediana. Próximo passo: medir com o aparelho parado, várias vezes, e perfilar a transição com Perfetto.

**Armadilhas encontradas:**

- Quebra de linha por `flexBasis` proporcional à fonte não funcionou no Yoga; a troca de layout é explícita por `fontScale`.
- Para mudar os ícones da barra de navegação com o app aberto, o AndroidX mexe na flag antiga, que o sistema ignora depois que a API nova foi usada.
- Medir quadros só com os dados na tela: tocar num skeleton produz números sem sentido.

**Contrato:** um remote compilado com `@omnistore/ui` anterior a 0.7.0, num host novo em tela larga, estoura a grade, porque o `Screen` passou a reservar o trilho. Publicar host e remotes juntos.

**Pendente:** foco ao fechar painéis e ordem de leitura no produto; erros de carregamento podem não ser anunciados; rodapés ocupam muita altura em paisagem; a barra de abas recalcula layout a cada quadro; a splash do Android 12+ segue o tema do sistema.

**Não verificado:** TalkBack, fluidez percebida, "Remover animações", 360 dp de largura, a outra rotação da paisagem, iOS e release federado.

## O que falta validar

Nada daqui foi verificado. Os itens que dependem de uma pessoa vêm com o roteiro. No [plano](../PLANO.md), é a etapa 6.

**Com o aparelho na mão**

1. Fluidez: tocar num produto e voltar; adicionar pelo "+" e ver o voo; arrastar um item do carrinho até remover; confirmar um pedido (check e confete); resgatar um cupom (selo e contagem do saldo); trocar de aba nos dois estilos de barra.
2. TalkBack: entrar na conta; percorrer Início, produto, carrinho e revisão conferindo a ordem de leitura; abrir e fechar o painel de filtros e o de resgate e ver onde o foco volta; provocar um aviso e conferir o anúncio.
3. "Remover animações" nas opções de acessibilidade do Android, e "Desligadas" no Perfil: nada deve deslizar.
4. Paisagem girando para o outro lado, com o trilho e o recorte da câmera.

**Sem validação em nenhum ambiente**

- iOS.
- No release federado (testado em 25/12/2026, ver o [plano de Federation](../PLANO-ESTUDO-MODULE-FEDERATION.md)): fluidez, desempenho e tempo de abertura.
- Telas de 360 dp de largura, tablet e dobrável.
- Remote publicado antes destas mudanças rodando no host novo.
- Versões incompatíveis de dependências compartilhadas além do caso da Fase 1.

**Limitações conhecidas**

- Os itens do carrinho são compartilhados entre contas.
- Um cupom resgatado pode ser usado várias vezes.
- Pedidos feitos no app não geram pontos.
- `npm audit` aponta 4 vulnerabilidades (2 altas) no analisador de CSS do `react-native-svg`, que o app não importa.
