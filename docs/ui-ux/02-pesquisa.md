# Pesquisa e orientações de tela

> **Status:** plano aprovado e implementado em 24/12/2026. Onde o código divergiu, e o que ficou pendente, está no [progresso](08-progresso.md). [Voltar ao índice](README.md).

Consultada em 24/12/2026. Revalide as fontes antes de decidir com base nelas.

Cada linha separa o que a fonte afirma do que o plano faz com isso. Números são das próprias fontes; confira o original antes de citá-los.

## Usabilidade em apps de varejo

| Achado | Fonte | No OmniStore |
| --- | --- | --- |
| 71% de 30 apps avaliados têm UX "medíocre" ou pior; nenhum é "bom" | [Baymard, apps de e-commerce](https://baymard.com/blog/mobile-app-ux-trends) | Há espaço para se destacar acertando o básico |
| 40% dos apps não têm um caminho visível para as categorias | [Baymard](https://baymard.com/blog/mobile-app-ux-trends) | Categorias no Início e em chips no catálogo |
| Falta botão explícito de busca e a consulta não permanece nos resultados | [Baymard](https://baymard.com/blog/mobile-app-ux-trends) | Botão "Buscar" no campo; termo mantido |
| Sugestões de busca repetidas ou irrelevantes prejudicam | [Baymard](https://baymard.com/blog/mobile-app-ux-trends) | Sugestões curtas, sem duplicatas, com categoria |
| Filtros aplicados devem aparecer resumidos acima da lista | [Baymard, web móvel](https://baymard.com/blog/mobile-ux-ecommerce) | Chips removíveis (ver [telas](04-telas.md)) |
| Bottom sheet: Voltar fecha, botão de fechar visível, sem empilhar, sem substituir páginas | [Nielsen Norman Group](https://www.nngroup.com/articles/bottom-sheet/) | Sheet só para filtro e confirmação; Produto é página |
| Menos de 1 s: nada. Até 10 s: skeleton na tela cheia, spinner em um bloco. Acima: progresso | [Nielsen Norman Group](https://www.nngroup.com/articles/skeleton-screens/) | Skeleton no catálogo; spinner em botão |

## Varejo e fidelidade: padrões a observar

### Super app

O Magalu pôs delivery dentro do próprio app em 2026 ([InfoMoney](https://www.infomoney.com.br/business/startups-magalu-poe-a-mochila-azul-e-entra-oficialmente-na-briga-do-delivery/)). O padrão que interessa: um serviço novo entra como seção, com a mesma sessão. É o papel dos remotes aqui.

### Progresso em fidelidade

O Starbucks Rewards passou a três níveis em março de 2026 ([Comunicaffe](https://www.comunicaffe.com/starbucks-reimagined-rewards-program-green-gold-reserve-2026/)). Recomendação: saldo visível fora da aba e dizer quanto falta. O plano adota o "faltam X pts" por cupom; níveis seriam regra de negócio inventada.

### Pontos não são o único modelo

No Mercado Livre, o Meli+ substituiu o antigo programa de pontos por benefícios de assinatura ([Mercado Pago](https://www.mercadopago.com.br/blog/meli-o-que-mudou-no-programa-de-recompensas-do-mercado-pago)). Aqui os pontos ficam, porque exercitam estado entre domínios.

### O que não copiar

Feeds infinitos com roleta, contagem regressiva e pressão de escassez, comuns em alguns marketplaces (há [estudo sobre padrões enganosos no Temu](https://quantux.telecom-paris.fr/2026/02/14/e/)). Não foi encontrado material confiável sobre redesenhos recentes das telas de Mercado Livre, Amazon ou Magalu, por isso nenhuma tela aqui se apresenta como inspirada em uma tela específica deles.

## Movimento e barra flutuante

| Achado | Fonte | No OmniStore |
| --- | --- | --- |
| A maioria das animações fica entre 100 e 400 ms; saídas mais curtas que entradas; ease-out é o mais usado | [Nielsen Norman Group](https://www.nngroup.com/articles/animation-duration/) | Tokens de 90 a 360 ms; 600 ms só na confirmação |
| No iOS 26, barras flutuantes translúcidas prejudicaram leitura e apertaram os controles | [Nielsen Norman Group](https://www.nngroup.com/articles/liquid-glass/) | Barra opaca, degradê atrás e rótulos visíveis |
| Não foi encontrada diretriz oficial do Material para barra de navegação flutuante | busca feita para este plano | As medidas da barra são proposta deste plano |
| RN 0.89 traz o backend de animação ligado por padrão | [blog oficial](https://reactnative.dev/blog/2026/12/09/react-native-0.89) | Base nova para animações; não verifiquei se o Reanimated 4.9 já a usa |
| View Transitions existe no RN 0.89, mas a flag viewTransitionEnabled vem desligada | node_modules do projeto | Não usar |
| Elemento compartilhado vem ligado no Reanimated 4.8+; não atravessa header nativo nem Modal | [Reanimated](https://docs.swmansion.com/react-native-reanimated/docs/shared-element-transitions/limitations/) | Só entre catálogo e produto, com a mesma imagem |
| react-native-screens 4 dificilmente terá a prévia do voltar preditivo (comentário sem data de um mantenedor) | [discussão 2540](https://github.com/software-mansion/react-native-screens/discussions/2540) | Voltar funciona, sem prévia animada |

## Orientações de tela

| Tema | Regra | Como fica no projeto |
| --- | --- | --- |
| Tela de referência | Note10+ do projeto: 1440 × 3040 px, densidade 560, área lógica de 411 × 869 dp, fonte em 0,9 | Mockups em 411 × 869. Testar também 360 dp de largura e fonte 1,3 e 2,0 |
| Toque | Android pede 48 × 48 dp ([guia](https://developer.android.com/guide/topics/ui/accessibility/apps)); WCAG 2.2 exige ao menos 24 × 24 ([2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)) | 48 dp em tudo; visual pode ser menor com hitSlop |
| Contraste | 4,5:1 para texto comum; 3:1 para texto grande e contornos | 52 pares de cor dos dois temas calculados, todos aprovados |
| Borda a borda | Fundo passa sob as barras; controles respeitam insets ([guia](https://developer.android.com/design/ui/mobile/guides/layout-and-content/edge-to-edge)) | Screen e StickyFooter aplicam os insets |
| Alcance do polegar | Ação principal perto da base (heurística de design) | Comprar, continuar e confirmar em rodapé fixo |
| Orientação e tamanho | Com targetSdk 37 (o do projeto), em telas com menor largura ≥ 600 dp o Android 17 ignora travas de orientação ([Android Developers](https://developer.android.com/about/versions/17/changes/ff-restrictions-ignored)) | Não travar: rolagem no celular e, em ≥ 600 dp, rail lateral e 4 colunas |
| iOS | No iPhone o projeto trava retrato; iPad aceita paisagem | Mesmo layout; iOS continua não validado |
| Movimento | Respeitar "remover animações" do sistema | Fade curto no lugar de deslocamentos |

### Base técnica confirmada

- React Native 0.89: Animated com `useNativeDriver: true` passa a animar também propriedades de layout ([blog oficial](https://reactnative.dev/blog/2026/12/09/react-native-0.89)). Cobre animações simples; gesto, lista que se reorganiza e elemento compartilhado pedem Reanimated.
- `boxShadow` e `filter` constam nos tipos do React Native instalado. `TextInput` usa `submitBehavior` (blurOnSubmit foi removido).
- `Appearance.setColorScheme` aceita 'light', 'dark' e 'auto' ([documentação](https://reactnative.dev/docs/appearance)).
