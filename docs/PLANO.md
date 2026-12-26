# Plano do que falta

Atualizado em 25/12/2026. Este é o documento que diz **o que fazer agora**. Os conceitos estão no [guia de estudo](GUIA-DE-ESTUDO.md).

## Onde o projeto está

- App completo no modo local e no modo federado (Android).
- Release federado testado no aparelho, com os remotes servidos pelo computador.
- Interface redesenhada, com validações manuais pendentes.
- 33 testes, sem automação: só rodam quando alguém lembra.

## Etapas, na ordem

| # | Etapa | O que você aprende | Situação |
|---|---|---|---|
| 1 | CI no GitHub Actions | Verificação automática a cada envio | A fazer |
| 2 | Vídeo ou GIF no README | Apresentar o projeto | A fazer |
| 3 | Versões incompatíveis | Como o compartilhamento falha | Parcial |
| 4 | Falhas e versões publicadas | Publicar e voltar atrás | Parcial |
| 5 | Teste de ponta a ponta | Testar o app como um usuário | A fazer |
| 6 | Validação da interface e desempenho | Medir antes de otimizar | Parcial |
| 7 | Documentação final | Explicar a arquitetura inteira | Parcial |

A CI vem primeiro porque protege as mudanças seguintes.

### 1. CI no GitHub Actions

- **O que é:** CI é um computador do GitHub que roda as verificações a cada envio.
- **Fazer:** workflow com Node 22, `npm ci`, `npm run lint`, `npx tsc --noEmit` e `npm test`. Depois, gerar também os dois remotes em produção, chamando `npx react-native bundle` direto: os scripts `federation:*` usam PowerShell.
- **Pronto quando:** o workflow passa no GitHub e o README mostra o selo.
- **A confirmar:** os testes nunca rodaram em Linux.

### 2. Vídeo ou GIF no README

- **Fazer:** gravar o fluxo principal e a troca de versão da Loja sem reinstalar (item 7 do guia).
- **Pronto quando:** quem abre o repositório entende o app sem instalar nada.

### 3. Versões incompatíveis de bibliotecas

- **O que é:** o que acontece quando um remote espera uma biblioteca diferente da que o host tem.
- **Já feito:** o teste com `@omnistore/ui`.
- **Fazer:** repetir com uma biblioteca de terceiros (por exemplo, o TanStack Query) e testar no aparelho um expose que não existe, hoje coberto só por teste automatizado.
- **Pronto quando:** cada caso tem o sintoma, o aviso no console e a recuperação registrados.

### 4. Falhas e versões publicadas

- **O que é:** publicar um remote sem quebrar quem está com o app aberto, e desfazer quando der errado.
- **Fazer, um experimento por vez:**
  1. Manifest inválido.
  2. Publicar com o app aberto.
  3. Remote antigo em um host novo.
  4. Uma pasta por versão no servidor e a volta para a anterior.
- **Pronto quando:** voltar a versão da Loja não exige gerar nada de novo.

### 5. Teste de ponta a ponta

- **O que é:** um robô que toca na tela como um usuário. A ferramenta a avaliar é o Maestro.
- **Fazer:** um fluxo de entrar, abrir um produto, pôr no carrinho e confirmar.
- **Pronto quando:** o fluxo passa no aparelho com um comando.
- **A confirmar:** instalação no Windows e se os rótulos atuais bastam para achar os elementos.

### 6. Validação da interface e desempenho

- **Fazer:** o roteiro de [o que falta validar](ui-ux/08-progresso.md#o-que-falta-validar) (fluidez, TalkBack, animações desligadas, paisagem) e perfilar a transição de produto com o Perfetto, com o aparelho parado e várias repetições.
- **Pronto quando:** cada item está marcado como aprovado, corrigido ou limitação conhecida.

### 7. Documentação final

- **Fazer:** diagrama da arquitetura, contratos, bibliotecas compartilhadas, comandos e limitações, partindo do guia e do [plano de Federation](PLANO-ESTUDO-MODULE-FEDERATION.md). Encerra a Fase 7 daquele plano.
- **Pronto quando:** alguém de fora roda o projeto só com a documentação.

## Depois, se quiser ir além

Nenhum destes é necessário para concluir o estudo.

| Assunto | O que é | Cuidado |
|---|---|---|
| Assinatura dos remotes | O app só executa arquivo assinado por você (`CodeSigningPlugin`) | Existe no Re.Pack 5.5.1; confirmar o uso com Module Federation |
| Uso sem servidor | Guardar o remote já baixado (`ScriptManager.setStorage`) | Guardar os scripts pode não bastar: o manifest também é baixado |
| iOS | Rodar o mesmo estudo no iPhone | Exige um Mac |

## Como trabalhar em cada etapa

1. Confira as versões instaladas e a documentação da mesma major.
2. Mude uma coisa por vez e veja funcionando no aparelho.
3. Explique no [guia](GUIA-DE-ESTUDO.md) o que mudou.
4. Atualize a tabela acima e faça o commit.
