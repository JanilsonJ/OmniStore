# OmniStore

O OmniStore é um projeto de estudo e portfólio em React Native. Seu objetivo é praticar a construção de **Super Apps** e explorar, futuramente, **Microfrontends Mobile**, incluindo Re.Pack e Module Federation.

## Visão do projeto

A implementação começa como um monólito organizado por domínios. A base principal deve concentrar responsabilidades compartilhadas, como autenticação e navegação, enquanto os fluxos de loja e fidelidade evoluem em áreas próprias. Em uma etapa posterior, esses fluxos poderão ser separados em módulos independentes para estudar integração, limites entre domínios e implantação de microfrontends.

Essa arquitetura é uma hipótese de partida para orientar o aprendizado, não um contrato rígido. Os domínios e sua organização podem mudar conforme o projeto amadurecer. O repositório ainda está no scaffold inicial do React Native; esses fluxos e a arquitetura modular são objetivos de evolução.

## Tecnologias

- **React Native** e **TypeScript** para a aplicação mobile.
- **Metro** para desenvolvimento e empacotamento no setup atual.
- **TanStack Query** (`@tanstack/react-query`) para buscar, armazenar em cache e sincronizar dados remotos da DummyJSON. Seu uso é obrigatório nos fluxos que consomem essa API; evite manter cópias paralelas desses dados em estado local ou global.
- **Zustand** para estado compartilhado do cliente que precisa sobreviver entre telas, como preferências e estado de interface. Seu uso é obrigatório quando esse tipo de estado compartilhado for introduzido; não o use para replicar o cache de dados remotos gerenciado pelo TanStack Query.
- **Re.Pack** e **Module Federation** como tecnologias futuras de estudo para módulos independentes.
- **DummyJSON** como API pública inicial para simular autenticação, catálogo, carrinhos e dados de usuário: [dummyjson.com](https://dummyjson.com/).

O foco é o desenvolvimento mobile e a arquitetura de front-end; o projeto não pretende construir um backend próprio. A integração com DummyJSON é a fonte de dados planejada para os primeiros fluxos.

### Uso obrigatório das bibliotecas de estado e dados

O projeto inclui TanStack Query e Zustand como parte dos objetivos de estudo. Novos fluxos devem aplicar cada biblioteca segundo sua responsabilidade: TanStack Query para estado de servidor (requisições, cache e sincronização com a API) e Zustand para estado de cliente compartilhado entre domínios ou telas. Estado local e efêmero de componentes pode continuar no próprio componente. Preserve limites por domínio e evite criar um store global como depósito de lógica.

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
