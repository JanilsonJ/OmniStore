# OmniStore

OmniStore é um projeto de estudo e portfólio em React Native e TypeScript. A aplicação pratica conceitos de Super Apps e organização por domínios, com fluxos de autenticação, loja e fidelidade. Os dados vêm da API pública DummyJSON e de dados locais de demonstração; o projeto não possui backend próprio.

## Estado atual

- **Autenticação:** login via DummyJSON e cadastro demonstrativo. A API não persiste novas contas, então o cadastro não pode ser usado como uma conta real para entrar depois.
- **Loja:** catálogo e busca de produtos da DummyJSON, detalhes do produto e carrinho local persistido no aparelho.
- **Fidelidade:** extrato calculado a partir dos carrinhos da DummyJSON e cupons locais de demonstração.
- **Navegação:** fluxo de autenticação e abas para Início, Loja e Fidelidade.

## Organização do código

- `src/host`: composição do app, autenticação e navegação principal.
- `src/modules/loja`: catálogo, detalhes e carrinho.
- `src/modules/fidelidade`: extrato de pontos e cupons.
- `src/shared`: tipos e utilitários pequenos compartilhados pelos domínios.

O projeto permanece como um monólito organizado por domínios. As telas Loja e Fidelidade ainda não são remotes e **Module Federation não está implementado**.

## Tecnologias

- **React Native** e **TypeScript** para a aplicação mobile.
- **Re.Pack 5 com Rspack** configurado como bundler. A integração usa os comandos do React Native CLI definidos em `react-native.config.js` e a configuração em `rspack.config.mjs`.
- **TanStack Query** para requisições e cache de dados remotos da DummyJSON.
- **Zustand** para estado compartilhado do cliente, como sessão, carrinho e resgates de cupons.
- **MMKV** para persistir estado local no aparelho.
- **DummyJSON** como API pública de estudo: [dummyjson.com](https://dummyjson.com/).

## Requisitos

- Node.js 22.11 ou superior.
- Dependências e ambiente nativo do React Native configurados para Android ou iOS.
- Xcode e CocoaPods para executar no iOS.

## Instalação e execução

Instale as dependências:

```sh
npm install
```

Inicie o servidor de desenvolvimento Re.Pack:

```sh
npm start
```

Em outro terminal, instale e abra o app Android:

```sh
npm run android
```

O script `android` não inicia um servidor junto com a instalação; deixe `npm start` ativo em outro terminal. No iOS, use `npm run ios`. Após instalar ou alterar dependências nativas, instale os pods em macOS com `cd ios && pod install`.

## Verificações

```sh
npm run lint
npx tsc --noEmit
npm test
```
