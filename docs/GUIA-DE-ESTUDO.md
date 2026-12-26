# Guia de estudo

Para quem já programa em React Native e nunca trabalhou com um app grande, dividido em partes. O histórico e os resultados detalhados ficam no [plano de estudo](PLANO-ESTUDO-MODULE-FEDERATION.md).

## O problema

Em um app comum, todo o código vira um pacote só. Com vários times, isso atrapalha: qualquer mudança exige gerar e publicar o app inteiro, e um time espera o outro.

A resposta estudada aqui é dividir o app: uma **base** instalada no celular e **partes** em JavaScript, construídas separadamente e baixadas com o app rodando. A ferramenta é o **Module Federation**; quem a faz funcionar no React Native é o **Re.Pack**, o empacotador usado no lugar do Metro.

Pense em um shopping: a base é o prédio, e cada parte é uma loja.

## 1. Host e remotes

- **O que é:** o **host** é o app instalado (login, abas, código nativo). **Remote** é cada parte baixada depois. **Expose** é o que um remote deixa o host usar.
- **No OmniStore:** o host fica em `src/host`. Os remotes são a Loja (`src/modules/loja`) e a Fidelidade (`src/modules/fidelidade`). Os exposes estão em `federation/config/remotes.mjs`.
- **Limite:** remote só entrega JavaScript. Uma biblioteca nativa nova exige APK novo.

**Em uma frase:** o host é o app instalado; os remotes são partes dele publicadas separadamente.

## 2. Como um remote chega ao celular

1. O host pede o **manifest** (`mf-manifest.json`): a lista do que o remote oferece.
2. Baixa o **container**: a porta de entrada do remote.
3. Baixa os **chunks**: os arquivos com o código das telas.

- **No OmniStore:** `src/host/federation/loadRemoteModule.ts` usa `loadRemote()`. Um `import` comum que falhasse derrubaria o app com erro fatal; `loadRemote()` devolve um erro que dá para tratar.

**Em uma frase:** o host lê o manifest e baixa só os arquivos do que vai mostrar.

## 3. Dependências compartilhadas

- **O que é:** bibliotecas que host e remotes usam em **uma única cópia**.
- **Problema que resolve:** com duas cópias do React, os hooks quebram. Com duas cópias da biblioteca de interface, um aviso criado pela Loja não aparece na tela.
- **No OmniStore:** `federation/config/shared.mjs`. `singleton` pede uma cópia só. `eager` coloca a biblioteca no pacote inicial (o host usa; os remotes, não).
- **Limite:** versão incompatível **não impede o carregamento**, só gera um aviso. O erro aparece depois, quando o remote usa algo que o host não tem.

**Em uma frase:** o host fornece as bibliotecas, e os remotes usam as dele.

## 4. Contratos

- **O que é:** o combinado sobre o que passa entre o host e um remote.
- **Problema que resolve:** se o host conhecesse as telas da Loja, os dois teriam que mudar juntos, e a separação não serviria para nada.
- **No OmniStore:** `src/shared/types/modules.ts`. Exemplo: o cupom sai da Fidelidade, passa pelo host e chega à Loja como dado simples. Um remote nunca importa o outro.
- **Limite:** o TypeScript só confere na compilação, e cada parte é compilada separadamente. Por isso quem recebe valida o dado em execução.

**Em uma frase:** as partes trocam dados simples e validados, sem conhecer o interior umas das outras.

## 5. Falha isolada

- **O que é:** se um remote não carregar, só a área dele falha.
- **No OmniStore:** `src/host/federation/createRemoteComponent.tsx` mostra a espera, o erro e o "Tentar novamente".
- **Como ver:** desligue o servidor dos remotes e reabra o app.
- **Limite:** o `ErrorBoundary` pega erro de renderização, não de um toque em botão (`onPress`).

**Em uma frase:** uma parte fora do ar não derruba o app.

## 6. Dados: TanStack Query e Zustand

| | TanStack Query | Zustand |
|---|---|---|
| Guarda | O que vem da API | O que é do app (sessão, carrinho, resgates) |
| Onde | Um cache só, criado no host (`App.tsx`) | Uma store por domínio, salva no aparelho com MMKV |

- Os remotes usam o cache do host porque a biblioteca é compartilhada (item 3).
- Compartilhar o Zustand **não** compartilha stores: cada domínio continua dono da sua.
- **Limite:** o cache do TanStack Query fica só na memória. Fechou o app, perdeu.

**Em uma frase:** dado do servidor vai no TanStack Query; dado do app, no Zustand.

## 7. Release federado

- **O que é:** rodar o app como seria em produção, sem o servidor de desenvolvimento, que compila tudo na hora.
- **Como funciona aqui:** os remotes viram arquivos prontos, o computador os serve (fazendo o papel de uma **CDN**, um servidor de arquivos na internet) e o cabo USB liga o celular a ele (`adb reverse`).
- **O que precisou ser ajustado:**

| Problema | Ajuste |
|---|---|
| O Android bloqueia HTTP em release | Liberação apenas para `localhost` |
| Os builds dos remotes eram de desenvolvimento | Comandos `federation:release:*` |
| O Gradle reaproveitava o pacote do build anterior | `--rerun` para gerar de novo |

- **Como ver a troca de versão sem reinstalar** (com o app já instalado e o servidor ligado, veja o [README](../README.md)):
  1. Mude o texto "Maiores descontos" em `src/modules/loja/components/DealsSection.tsx`.
  2. Rode `npm run federation:release:build -- -Remote loja`.
  3. Feche e abra o app: o texto novo aparece.
  4. Desfaça a mudança e gere de novo.

**Em uma frase:** publicar um remote é trocar arquivos no servidor; o app pega a versão nova ao abrir.

## 8. CI (integração contínua)

- **O que é:** uma máquina do GitHub que confere o projeto a cada envio de código.
- **Problema que resolve:** enviar algo quebrado por esquecer de testar, ou algo que só funciona no seu computador.
- **No OmniStore:** `.github/workflows/ci.yml` instala as dependências (`npm ci`, exatamente as versões do `package-lock.json`) e roda lint, tipos, testes e o build de produção da Loja e da Fidelidade, em cada push na `main` e em cada pull request. Cada remote é gerado sozinho, sem o app: é a independência entre builds na prática.
- **Como ver:** na aba **Actions** do repositório no GitHub.
- **Armadilha:** no Re.Pack 5.5.1, `react-native bundle` termina como sucesso mesmo com `compiled with 1 error`, e ainda grava o manifest. Por isso `scripts/build-federation-release.ps1` só aceita o build se o relatório do `--json` foi gravado. Os outros scripts de build ainda não têm essa checagem.
- **Limite:** não gera o app e não abre nada no celular. Um remote pode compilar e mesmo assim não carregar no aparelho.

**Em uma frase:** a CI roda suas verificações sozinha, mas só as que você mandar.

## O que este projeto ainda não tem

Saber o que falta também faz parte do estudo. Uma publicação real precisaria de:

- **Assinatura dos remotes:** hoje o app executa o que o endereço responder.
- **Versões publicadas em pastas separadas,** para voltar atrás quando algo quebrar.
- **Reserva para quando o servidor cair:** hoje a parte fica indisponível.
- **Teste de ponta a ponta** e validação no iOS.

A ordem para resolver isso está no [plano de desenvolvimento e estudo](PLANO-DE-DESENVOLVIMENTO-E-ESTUDO.md).
