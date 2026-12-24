# Plano de UI/UX, design system e movimento

## Situação em 24/12/2026

| Item | Situação |
| --- | --- |
| Direção visual: cores, componentes e telas | **Aprovada** |
| Barra de abas flutuante, transições e microinterações | **Aprovada como plano** |
| Decisões listadas abaixo | **Definidas** |
| Implementação no código | **Não iniciada** |

O objetivo principal do projeto continua sendo estudar Module Federation. Este plano entra como o próximo eixo, e a parte que toca a federação (pacote compartilhado e animação vinda de remotes) é provada antes do resto.

## Documentos

| Documento | Conteúdo |
| --- | --- |
| [01 — Diagnóstico](01-diagnostico.md) | Problemas do app atual, com arquivo, linha, consequência e correção |
| [02 — Pesquisa](02-pesquisa.md) | Referências de usabilidade, varejo, movimento e orientações de tela |
| [03 — Design system](03-design-system.md) | Tokens, componentes, regras de integração e checklist |
| [04 — Telas](04-telas.md) | Mockups das telas, estados e telas largas |
| [05 — Movimento](05-movimento.md) | Durações, molas, mapa de transições, barra flutuante e movimento reduzido |
| [06 — Arquitetura](06-arquitetura.md) | omni-ui e Reanimated na federação, contratos e organização do código |
| [07 — Roteiro](07-roteiro.md) | Fases, testes, riscos, decisões e fontes |
| [08 — Progresso](08-progresso.md) | O que foi feito, verificado e o que falta |

Dados reaproveitáveis: [`tokens/cores.json`](tokens/cores.json) (temas claro e escuro) e [`tokens/icones.json`](tokens/icones.json) (desenhos SVG em grade de 24).

O canvas original, com o protótipo animado, está em um [artifact privado no claude.ai](https://claude.ai/artifact/2sTR8dzW8htB1neq5pJzVQ): só o autor do projeto consegue abrir. O protótipo não está neste repositório; o comportamento dele está descrito no documento 05.

## Decisões

Definidas pelo autor do projeto em 24/12/2026. Definido não é implementado.

| Decisão | Escolha |
| --- | --- |
| Cores | As do planejamento (índigo e amarelo solar), em [`tokens/cores.json`](tokens/cores.json) |
| Fonte | Manrope, a do planejamento |
| Design system na federação | Pacote local compartilhado |
| Motor de animação | Reanimated, Worklets e Gesture Handler |
| Ícones | `react-native-svg` |
| Estilo da barra | As duas (deslizante e expansível), à escolha nas configurações |
| Barra ao rolar | Os dois comportamentos (fixa e encolher), à escolha nas configurações |
| Animação | Pode ser desativada nas configurações |
| Barra em produto, carrinho e revisão | Esconder |
| Preço exibido e somado | Com desconto |
| Cupom entre Fidelidade e Loja | Mediado pelo host |
| Tela Início | Blocos expostos pelos remotes |

O padrão é a barra deslizante e fixa, e a opção de desativar animação vale para o app inteiro, não só para a barra. Detalhes no [roteiro](07-roteiro.md#decisões).

## Por onde começar

1. **Fase 0:** capturar o app atual no aparelho e confirmar os dois itens "prováveis" do diagnóstico.
2. **Fase 1:** provar, no Re.Pack 5.5.1, que (a) um toast chamado por um remote aparece no host via `@omnistore/ui` compartilhado e (b) um worklet escrito dentro da Loja roda. O resultado pode mudar as fases seguintes.

## O que foi e o que não foi verificado

Verificado em 24/12/2026, no commit `a4430b8`:

- `tsc`, `lint` e os 3 testes passavam antes deste plano.
- Versões em `node_modules`: React Native 0.89.0, React 19.3.0, Re.Pack 5.5.1, Rspack 1.7.12, TanStack Query 5.108.7 e Zustand 5.1.0.
- Contraste de 52 pares de cor, calculado por script.
- `Repack.getJsTransformRules()` usa só `builtin:swc-loader`, que não aplica os plugins do `babel.config.js`.

**Não verificado:**

- Nada foi implementado, instalado ou testado em aparelho.
- O protótipo é simulação em HTML e CSS; fluidez, molas e gestos só se confirmam no app.
- Worklets vindos de um remote, e o `@omnistore/ui` no `shared`.
- Gesture Handler 3 com React Native 0.89.
- iOS e modo federado em release continuam sem validação.

Versões e documentação mudam. Antes de implementar, repita a conferência descrita no [plano de Federation](../PLANO-ESTUDO-MODULE-FEDERATION.md#regra-de-compatibilidade-de-versões).
