# OmniStore

O OmniStore é um projeto de estudo e portfólio em React Native. Seu objetivo é praticar a construção de **Super Apps** e explorar, futuramente, **Microfrontends Mobile**, incluindo Re.Pack e Module Federation.

## Visão do projeto

A implementação começa como um monólito organizado por domínios. A base principal deve concentrar responsabilidades compartilhadas, como autenticação e navegação, enquanto os fluxos de loja e fidelidade evoluem em áreas próprias. Em uma etapa posterior, esses fluxos poderão ser separados em módulos independentes para estudar integração, limites entre domínios e implantação de microfrontends.

Essa arquitetura é uma hipótese de partida para orientar o aprendizado, não um contrato rígido. Os domínios e sua organização podem mudar conforme o projeto amadurecer. O repositório ainda está no scaffold inicial do React Native; esses fluxos e a arquitetura modular são objetivos de evolução.

## Tecnologias

- **React Native** e **TypeScript** para a aplicação mobile.
- **Metro** para desenvolvimento e empacotamento no setup atual.
- **Re.Pack** e **Module Federation** como tecnologias futuras de estudo para módulos independentes.
- **DummyJSON** como API pública inicial para simular autenticação, catálogo, carrinhos e dados de usuário: [dummyjson.com](https://dummyjson.com/).

O foco é o desenvolvimento mobile e a arquitetura de front-end; o projeto não pretende construir um backend próprio. A integração com DummyJSON é a fonte de dados planejada para os primeiros fluxos.

## Começar

Requer Node.js 22.11 ou superior e o ambiente nativo configurado para Android ou iOS.

```sh
npm install
npm start
```

Com o Metro ativo, use outro terminal para iniciar o app:

```sh
npm run android
# ou
npm run ios
```

Para verificar o projeto, execute `npm test` e `npm run lint`.
