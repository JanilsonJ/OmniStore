# Plano de desenvolvimento e estudo

Retrato do projeto em 25/12/2026: o que foi feito e o que será feito. Não é atualizado a cada etapa.

## Objetivo

Aprender, na prática, como um app React Native grande é dividido em partes publicadas separadamente (**Module Federation** com **Re.Pack 5**), usando uma loja com programa de fidelidade como cenário. **TanStack Query** e **Zustand** são estudados dentro dessa arquitetura.

## O que foi feito

### 1. Base do app (14 e 15/12)

Login, Loja com catálogo e carrinho, Fidelidade com pontos e cupons, e o Re.Pack no lugar do Metro. O código foi separado por assunto: `src/host`, `src/modules/loja` e `src/modules/fidelidade`.

**Estudo:** organizar por assunto ainda não divide o app; tudo sai em um pacote só. Também: dado da API no TanStack Query e dado do app no Zustand.

### 2. Preparação para a Federation (17/12)

[Registro do ponto de partida](ETAPA-0-MODULE-FEDERATION.md) e [plano em fases](PLANO-ESTUDO-MODULE-FEDERATION.md).

**Estudo:** conferir as versões instaladas antes de copiar exemplos, porque a configuração muda entre versões.

### 3. Loja e Fidelidade como remotes (24/12)

As duas viraram **remotes**: partes construídas separadamente, que o **host** (o app instalado) baixa em execução. Se uma falha, o resto continua e há "Tentar novamente".

**Estudo:** manifest, expose e dependências compartilhadas. A primeira prova compilava e não abria, por causa de como as bibliotecas eram compartilhadas.

### 4. Redesenho da interface (24/12)

Componentes próprios em `packages/ui`, tema claro e escuro, animações e gestos, telas novas e um Início montado com um bloco de cada remote. [Detalhes](ui-ux/08-progresso.md).

**Estudo:** o que é comum às partes precisa ser compartilhado, e o que passa entre elas precisa de contrato: o cupom sai da Fidelidade, passa pelo host e chega à Loja.

### 5. Release federado (25/12)

O app rodou como em produção, com os remotes em arquivos servidos pelo computador. Uma versão nova da Loja apareceu sem reinstalar o app. Também nasceu o [guia de estudo](GUIA-DE-ESTUDO.md).

**Estudo:** a diferença entre o servidor de desenvolvimento e publicar arquivos.

## O que será feito

| # | Etapa | O que fazer | O que se aprende | Entrega |
|---|---|---|---|---|
| 1 | CI no GitHub Actions | Rodar lint, tipos, testes e build dos remotes a cada envio | Verificação automática | Selo no README |
| 2 | Vídeo ou GIF | Gravar o app e a troca de versão | Apresentar o que foi feito | README que se entende sem instalar |
| 3 | Versões incompatíveis | Fazer um remote pedir uma biblioteca diferente da do host | Como o compartilhamento falha | Sintoma e correção registrados |
| 4 | Falhas e versões | Manifest inválido, remote antigo, uma pasta por versão | Publicar e voltar atrás | Retorno à versão anterior sem gerar de novo |
| 5 | Teste de ponta a ponta | Um robô (avaliar o Maestro) faz uma compra | Testar como o usuário | Fluxo que roda com um comando |
| 6 | Validação e desempenho | TalkBack, animações, paisagem e a transição lenta de produto | Medir antes de otimizar | Cada item aprovado, corrigido ou assumido |
| 7 | Documentação final | Diagrama, contratos, comandos e limitações | Explicar a arquitetura inteira | Alguém de fora roda o projeto |

A ordem começa pela CI porque ela protege as mudanças seguintes. O projeto está concluído ao fim da etapa 7.

## Opcional

- **Assinatura dos remotes:** o app só executa arquivos assinados por você.
- **Uso sem servidor:** guardar no aparelho o remote já baixado.
- **iOS:** exige um Mac.

## Como estudar cada etapa

1. Leia o assunto no [guia](GUIA-DE-ESTUDO.md).
2. Preveja o que vai acontecer antes de rodar.
3. Faça uma mudança por vez e veja no aparelho.
4. Explique o resultado com as suas palavras. Se não conseguir, volte ao passo 1.
