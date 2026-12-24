# Movimento, transições e barra flutuante

> **Status:** plano aprovado e implementado em 24/12/2026. Onde o código divergiu, e o que ficou pendente, está no [progresso](08-progresso.md). [Voltar ao índice](README.md).

O protótipo animado existe apenas no [artifact](https://claude.ai/artifact/2sTR8dzW8htB1neq5pJzVQ) (página "Protótipo"); é simulação em CSS, não o app.

O plano de movimento: o que se mexe, por quanto tempo, com que motor. O protótipo mostra o comportamento; aqui ficam os números.

Esta recomendação substitui a anterior (usar só `Animated`). Para o que se quer (gestos que seguem o dedo, listas que se reorganizam e imagem compartilhada), o Animated puro não basta: a proposta é Reanimated 4.9 com Worklets 0.15 e Gesture Handler 3. Nada disso foi instalado ou testado neste projeto.

## Princípios

### Explicar o caminho

A animação diz de onde a tela veio e para onde o item foi. Se não explica nada, não entra.

### Responder na hora

Todo toque tem retorno em até 100 ms, mesmo que o resultado demore.

### Sair mais rápido do que entrar

Quem fecha já decidiu. Entradas de 240 a 360 ms; saídas de 160 a 280 ms.

### Nunca travar

Dá para interromper, tocar de novo e desligar. Nada espera a animação acabar.

## Durações e curvas

Referência: a Nielsen Norman Group recomenda de 100 a 500 ms, com a maioria entre 100 e 400 ms.

| Token | Valor | Curva | Uso |
| --- | --- | --- | --- |
| `motion.press` | 90 ms | ease-out | Pressionar |
| `motion.fast` | 160 ms | sair (0.3, 0, 0.8, 0.15) | Saídas e fades |
| `motion.base` | 240 ms | padrão (0.2, 0, 0, 1) | Trocar de aba, itens de lista |
| `motion.screen` | 320 ms | padrão | Telas e painéis |
| `motion.hero` | 360 ms | padrão | Elemento compartilhado |
| `motion.celebrate` | 600 ms | entrar (0.05, 0.7, 0.1, 1) | Só o pedido confirmado e o resgate |

## Molas

Valores iniciais para ajustar no aparelho.

| Mola (Reanimated) | stiffness | damping | Uso |
| --- | --- | --- | --- |
| `spring.snappy` | 420 | 34 | Borda da frente da pílula, chips, botões |
| `spring.gentle` | 220 | 28 | Borda de trás da pílula, bottom sheet |
| `spring.bouncy` | 380 | 18 | Ícone da aba e contador |

## Mapa de transições

"Do sistema": no Android, a navegação nativa não deixa mudar a duração (animationDuration vale só no iOS).

| Transição | O que se vê | Tempo | Como fazer |
| --- | --- | --- | --- |
| Trocar de aba | Conteúdo desliza 32 dp na direção da aba, com fade; a pílula estica até a nova aba | 240 ms + mola | Navegação `sceneStyleInterpolator` e barra própria |
| Catálogo → Produto | A imagem do card vira o topo do produto; o texto aparece em seguida | 360 ms | Reanimated `sharedTransitionTag` com `animation: 'fade'` |
| Início → Produto | Fade subindo | do sistema | Navegação `'fade_from_bottom'`. Outro navegador: sem elemento compartilhado |
| Avançar (carrinho, cupons) | Entra pela direita | do sistema | Navegação `'slide_from_right'` |
| Busca | Fade, e o teclado sobe | do sistema | Navegação `'fade'` |
| Revisar pedido | Sobe de baixo | do sistema | Navegação `'slide_from_bottom'` |
| Confirmar pedido | Fade; o check se desenha; confete curto, uma vez | 600 ms | Reanimated e `StackActions.replace` |
| Login → Início | Acesso some; Início em cascata; barra sobe | 320 ms | Reanimated animações de entrada |
| Entrar em produto ou carrinho | A barra desce e sai; na volta, sobe | 240 ms | Reanimated com `onFocusModeChange` |
| Bottom sheet | Sobe em mola, fundo escurece, arrasta para fechar | mola · 200 ms | Reanimated + Gesture Handler |
| Remote carregando → tela | Skeleton dá lugar ao conteúdo | 200 ms | Reanimated no `createRemoteComponent` |
| Voltar pelo gesto do Android | Funciona, mas sem a prévia da tela de trás | — | Limitação: `react-native-screens` 4 não anima o voltar preditivo |

## Microinterações

| Quando | Resposta | Tempo | Motor |
| --- | --- | --- | --- |
| Pressionar | Botão encolhe para 0,96; ícone, para 0,82 | 90 ms | Reanimated |
| Adicionar ao carrinho | Botão vira "Adicionado", miniatura voa até o carrinho, contador pulsa, aviso sobe | 520 ms | Reanimated |
| Mudar quantidade | Número rola para cima ou para baixo; total acompanha | 180 ms | Reanimated |
| Arrastar item do carrinho | Segue o dedo; além de 110 dp remove, senão volta | gesto + mola | Reanimated + Gesture Handler |
| Remover e desfazer | A linha sai e as outras sobem; desfazer faz o inverso | 280 ms | Reanimated animação de layout |
| Filtrar | Chip preenche; grade em crossfade, sem cascata | 200 ms | Reanimated |
| Primeira carga da Loja | Cartões em cascata de 40 ms, no máximo 6, uma única vez | 320 ms | Reanimated |
| Rolar o catálogo | Título grande encolhe e ganha divisória | segue o dedo | Reanimated |
| Puxar para atualizar | Indicador do sistema | do sistema | Nativo `RefreshControl` |
| Erro no campo | Tremor de 6 dp, duas vezes, e a mensagem aparece | 240 ms | Reanimated |
| Extrato ↔ Meus cupons | O polegar do controle desliza | 240 ms | Reanimated |
| Resgatar cupom | Painel desce, selo assenta, saldo conta até o novo valor | 600 ms | Reanimated |
| Aviso (toast) | Sobe acima da barra; arrasta para dispensar | 320 / 160 ms | Reanimated |
| Trocar o tema | Troca imediata | 0 | Nativo `Appearance` |

## Barra de abas flutuante

Ela pertence ao host: entra pela propriedade tabBar do navegador de abas, e os remotes só recebem o espaço que devem deixar.

[Início](#)[3 Loja](#)[Fidelidade](#)[Perfil](#)

| Aspecto | Especificação |
| --- | --- |
| Posição | 16 dp das laterais; acima da barra do sistema: `insets.bottom + 8`, no mínimo 16 dp |
| Forma | 68 dp de altura, cantos totais, fundo opaco (sem vidro), borda de 1 dp e sombra |
| Conteúdo | Quatro abas de mesma largura, ícone e rótulo sempre visíveis; alvo de cerca de 90 × 58 dp |
| Indicador | Pílula em `primary`; a cor do ícone e do texto muda exatamente onde ela passa |
| Atrás da barra | Degradê até `bg` para o conteúdo não brigar com os rótulos |
| Espaço para o conteúdo | Cerca de 100 dp no fim de toda lista; o host publica o valor e os remotes leem |
| Toast e rodapés | O toast fica acima da barra; telas com botão fixo escondem a barra |
| Teclado | A barra se esconde |
| Telas de foco | Produto, carrinho e revisão: desce e sai |
| Ao rolar | Fixa ou encolher no catálogo, à escolha nas configurações. Encolher economiza espaço, mas tira os rótulos |
| Tocar na aba ativa | Volta ao topo, como hoje faz a navegação padrão |
| Leitor de tela | `role: tab`, estado selecionado e "Loja, 3 itens no carrinho, aba 2 de 4" |

## Configurações

Definido em 24/12/2026. Ficam no Perfil (host) e são persistidas.

| Opção | Valores | Padrão |
| --- | --- | --- |
| Estilo da barra | Deslizante (quatro rótulos) · expansível (rótulo só na aba ativa) | Deslizante |
| Barra ao rolar | Fixa · encolher no catálogo | Fixa |
| Animações | Ligadas · desligadas | Ligadas |

A tabela da barra acima descreve o estilo deslizante. A expansível muda só a largura das abas e os rótulos.

## Movimento reduzido

Vale quando "Remover animações" está ligado no Android ou quando a animação é desligada no app.

| Animação | Comportamento |
| --- | --- |
| Transições de tela e aba | Fade de 150 ms, sem deslocamento |
| Pílula da barra | Salta para a aba |
| Elemento compartilhado e miniatura voando | Não acontecem |
| Cascata, confete, tremor, contagem de pontos | Não acontecem; o valor final aparece direto |
| Skeleton | Parado |
| Gestos | Continuam: arrastar é controle, não enfeite |

## O que não vai animar

- Troca de tema: o React Native re-renderiza e a troca é imediata.
- Cascata a cada visita: só na primeira carga. Repetida, vira espera.
- Preço, erro e saldo nunca piscam nem pulsam para chamar atenção.
- Sem vidro fosco na barra: a Nielsen Norman Group criticou o efeito no iOS 26 por prejudicar a leitura.

## Como verificar no aparelho

- Medir em build de release; em desenvolvimento as animações ficam mais lentas.
- Note10+ a 60 Hz: cada quadro tem 16,7 ms. Conferir quadros perdidos com `adb shell dumpsys gfxinfo com.omnistore`.
- Gravar a tela e assistir quadro a quadro as transições de aba, produto e remoção.
- Repetir com "Remover animações" ligado e com TalkBack.
- Repetir no modo federado: é onde os worklets dos remotes precisam funcionar.

## Quadro a quadro

Troca de aba (as duas bordas da pílula usam molas diferentes), variações da barra, imagem compartilhada, adicionar ao carrinho e remover item.

![Quadro a quadro](img/movimento-quadros.png)
