# Roteiro, riscos e decisões

> **Status:** plano aprovado e implementado em 24/12/2026. Onde o código divergiu, e o que ficou pendente, está no [progresso](08-progresso.md). [Voltar ao índice](README.md).

Cada fase termina com o app rodando nos modos local e federado, e com tsc, lint e testes passando. Os tamanhos são relativos (P, M, G), não prazos.

## Fases

| Fase | Entrega | Pronto quando | O que ensina de federação | Tam. |
| --- | --- | --- | --- | --- |
| 0. Linha de base | Capturas do app atual no Note10+, claro, escuro e paisagem; decisões de marca | Os dois itens "provável" do diagnóstico confirmados ou descartados | — | P |
| 1. Provas de federação | Pacote com tokens, Text, Button e toast; SVG; Reanimated e um worklet na Loja | Toast da Loja aparece no host; worklet do remote roda; versão diferente testada | singleton, eager, versão, código de UI vindo de remote | G |
| 2. Fundamentos e casca | Tokens, ícones, Screen, AppBar, barra flutuante (dois estilos, fixa ou encolhendo), preferências persistidas, transições de aba e pilha, formatMoney | Sem cabeçalho duplo, pílula correta nas 4 abas e nas quatro combinações da barra, nada escondido atrás dela | Host dono da moldura, remote dono do header | M |
| 3. Acesso e perfil | TextField, Login, Cadastro, Perfil, tema e configurações (barra e animação) | Formulário usável com teclado aberto e TalkBack; preferências mantidas após reabrir | Tema atravessa os bundles pelo React Native compartilhado | M |
| 4. Loja | Busca, grade paginada (useInfiniteQuery), filtros, produto com imagem compartilhada, voo ao carrinho, arrasto, revisão e estados | Sem Alert no fluxo; transições sem salto em release | Remote grande com cache do host | G |
| 5. Fidelidade | Saldo com contagem, cupons, resgate com selo, meus cupons e uso no carrinho | Cupom resgatado desconta no carrinho | Comunicação entre remotes mediada pelo host | M |
| 6. Início federado | Exposes HomeShelf e PointsSummary | Cada bloco carrega e falha sozinho | Vários exposes, carregamento em paralelo | M |
| 7. Qualidade | Acessibilidade, fonte 2,0, telas largas, movimento reduzido, quadros perdidos em release | Roteiro de testes abaixo concluído no aparelho | Release federado continua como estudo à parte | M |

## Se quiser começar pequeno

Fases 0 e 1. Elas respondem as duas perguntas que podem mudar o resto: o design system compartilhado funciona neste Re.Pack 5.5.1? E um worklet que vem de um remote roda? Se a primeira falhar, entra a opção B; se a segunda falhar, as animações da Loja e da Fidelidade ficam no Animated, sem arrasto nem imagem compartilhada.

## Roteiro de testes no aparelho

- Tema claro, escuro e troca com o app aberto
- Fonte do sistema em 1,3 e 2,0
- Largura de 360 dp e paisagem
- Teclado aberto em Login e Cadastro
- Navegação por gestos e por três botões

- TalkBack: comprar e resgatar sem olhar
- "Remover animações" ligado
- Sem rede; rede lenta
- Loja fora do ar e recuperação
- Entrar e sair das abas repetidas vezes

## Riscos

| Risco | Gravidade | O que fazer |
| --- | --- | --- |
| Compartilhar o pacote local não funcionar como esperado | Alta | Provar na Fase 1; opção B pronta |
| Worklets de um remote não rodarem, ou versão diferente da do binário | Alta | Provar na Fase 1; fixar versões exatas; Animated como reserva |
| Gesture Handler 3 sem suporte declarado ao RN 0.89 | Média | Testar na Fase 1; PanResponder como reserva |
| Barra flutuante encobrir conteúdo ou botões | Média | Um único valor de inset; conferir cada tela com fonte 2,0 |
| Remote usar API do omni-ui que o host instalado não tem | Alta | Versionar; testar; degradar com o ErrorBoundary |
| Início carregar dois remotes logo na abertura | Média | Skeleton por bloco; medir o tempo antes e depois |
| A DummyJSON não documenta combinar busca e categoria na mesma consulta | Média | Categoria e ordenação no servidor; com termo de busca, filtrar a categoria no app |
| Escopo grande para um estudo de federação | Média | Parar na Fase 2 já entrega ganho visível |
| iOS e release federado não validados | Média | Não anunciar como prontos |
| Conteúdo da DummyJSON em inglês numa interface em português | Baixa | Traduzir categorias no app; nomes e descrições ficam como vêm |

## Decisões

Definidas em 24/12/2026. Definido não é implementado.

| Tema | Escolha | Consequência |
| --- | --- | --- |
| Cores | Índigo e amarelo solar, valores de [`tokens/cores.json`](tokens/cores.json) | Substituem o azul atual |
| Fonte | Manrope | Asset nativo: novo APK |
| Design system na federação | A: pacote local compartilhado | Remotes dependem da versão do host; provar na Fase 1 |
| Motor de animação | Reanimated, Worklets e Gesture Handler | Novo APK e nova transformação de código no host e em todos os remotes; provar na Fase 1 |
| Ícones | react-native-svg com desenho próprio | Novo APK |
| Estilo da barra | Deslizante e expansível, à escolha | Duas variações para construir e testar |
| Barra ao rolar | Fixa e encolher no catálogo, à escolha | A Loja precisa avisar a rolagem ao host; são quatro combinações com o estilo |
| Animação | Pode ser desativada nas configurações | A preferência precisa chegar aos remotes |
| Abas em produto, carrinho e revisão | Esconder | Novo `onFocusModeChange` no contrato |
| Preço exibido e somado | Com desconto: price × (1 − discountPercentage/100), a mesma conta do discountedTotal dos carrinhos da DummyJSON | Muda o total de hoje |
| Cupom entre Fidelidade e Loja | Mediado pelo host, na Fase 5 | Novos `coupon` e `onUseCoupon` |
| Início | Blocos expostos pelos remotes | Novos `exposes` |

Também definido:

- O padrão é a barra deslizante e fixa.
- A opção de desativar animação vale para o app inteiro. "Remover animações" do Android prevalece: o app pode desligar movimento, nunca religar.

## Fontes

- [Baymard: tendências de UX em apps de e-commerce](https://baymard.com/blog/mobile-app-ux-trends)
- [Baymard: tendências de UX móvel](https://baymard.com/blog/mobile-ux-ecommerce)
- [Nielsen Norman Group: bottom sheets](https://www.nngroup.com/articles/bottom-sheet/)
- [Nielsen Norman Group: skeleton screens](https://www.nngroup.com/articles/skeleton-screens/)
- [Android: acessibilidade](https://developer.android.com/guide/topics/ui/accessibility/apps)
- [Android: edge-to-edge](https://developer.android.com/design/ui/mobile/guides/layout-and-content/edge-to-edge)
- [Android 17: orientação e redimensionamento](https://developer.android.com/about/versions/17/changes/ff-restrictions-ignored)
- [WCAG 2.2, tamanho de alvo](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)
- [React Native 0.89](https://reactnative.dev/blog/2026/12/09/react-native-0.89)
- [React Native: Appearance](https://reactnative.dev/docs/appearance)
- [Re.Pack 5: ModuleFederationPluginV2](https://re-pack.dev/api/plugins/module-federation-v2)
- [Re.Pack: Module Federation](https://re-pack.dev/docs/features/module-federation)
- [Module Federation: shared](https://module-federation.io/configure/shared.html)
- [DummyJSON: produtos](https://dummyjson.com/docs/products)
- [InfoMoney: Magalu Delivery](https://www.infomoney.com.br/business/startups-magalu-poe-a-mochila-azul-e-entra-oficialmente-na-briga-do-delivery/)
- [Re.Pack: Reanimated](https://re-pack.dev/docs/features/reanimated)
- [Reanimated: compatibilidade](https://docs.swmansion.com/react-native-reanimated/docs/guides/compatibility/)
- [Reanimated: elemento compartilhado](https://docs.swmansion.com/react-native-reanimated/docs/shared-element-transitions/overview/)
- [Callstack: super-app-showcase](https://github.com/callstack/super-app-showcase)
- [Nielsen Norman Group: duração de animações](https://www.nngroup.com/articles/animation-duration/)
- [Nielsen Norman Group: Liquid Glass](https://www.nngroup.com/articles/liquid-glass/)
- [Comunicaffe: Starbucks Rewards 2026](https://www.comunicaffe.com/starbucks-reimagined-rewards-program-green-gold-reserve-2026/)
- [Mercado Pago: mudanças no Meli+](https://www.mercadopago.com.br/blog/meli-o-que-mudou-no-programa-de-recompensas-do-mercado-pago)
- [Telecom Paris: padrões enganosos no Temu](https://quantux.telecom-paris.fr/2026/02/14/e/)

Versões conferidas em node_modules em 24/12/2026: React Native 0.89.0, React 19.3.0, Re.Pack 5.5.1, Rspack 1.7.12, TanStack Query 5.108.7, Zustand 5.1.0. react-native-svg, Reanimated, Worklets e Gesture Handler foram instalados na Fase 1; as versões estão no [progresso](08-progresso.md#fase-1-provas-de-federação).
