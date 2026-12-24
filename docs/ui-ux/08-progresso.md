# Progresso da implementação

Registro para retomar o trabalho em outra sessão. O plano está no [roteiro](07-roteiro.md); [voltar ao índice](README.md).

## Situação

| Fase | Situação |
| --- | --- |
| 0. Linha de base | Concluída em 24/12/2026 |
| 1. Provas de federação | Não iniciada |
| 2 a 7 | Não iniciadas |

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
