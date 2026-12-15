# Contexto do Projeto

OmniStore é um projeto de estudo e portfólio em React Native para praticar conceitos de Super Apps e arquitetura de front-end mobile. A aplicação está organizada como um monólito por domínios, com uma base principal para autenticação e navegação e fluxos de loja e fidelidade.

Re.Pack 5 com Rspack está configurado como bundler para estudo. Os domínios Loja e Fidelidade continuam dentro do mesmo app; não são módulos remotos. Module Federation é uma possibilidade futura de aprendizado, não uma estrutura implementada nem uma decisão imutável.

O projeto prioriza mobile e arquitetura de front-end, sem backend próprio. DummyJSON (`https://dummyjson.com/`) é a fonte pública para simular autenticação, catálogo, carrinhos e dados de usuário. Recursos que a API não persiste, como o cadastro, devem permanecer claramente identificados como demonstrativos.

## Boas Práticas

- Mantenha cada domínio responsável por seus próprios componentes, telas, consultas, stores e regras; evite dependências diretas entre domínios.
- Deixe autenticação, navegação e outras capacidades compartilhadas em limites claros, evitando que se tornem depósitos de lógica dos domínios.
- Faça integrações entre domínios por interfaces explícitas e dependências pequenas. Evite compartilhar detalhes internos ou estado sem necessidade.
- Organize o monólito de modo que um fluxo possa ser extraído no futuro. Re.Pack está configurado como bundler de estudo, mas não introduza Module Federation ou infraestrutura de remotes antes de haver uma necessidade concreta de estudo.
- Trate a estrutura e os limites atuais como ponto de partida: ajuste-os à medida que os fluxos e o aprendizado evoluírem.

## Bibliotecas obrigatórias de estudo

- Use **TanStack Query** (`@tanstack/react-query`) obrigatoriamente nos fluxos que acessam dados remotos, incluindo DummyJSON, para requisições, cache e sincronização do estado de servidor.
- Use **Zustand** obrigatoriamente quando um fluxo precisar compartilhar estado de cliente entre telas ou domínios, como preferências ou estado de interface.
- Não replique no Zustand dados remotos ou o cache mantido pelo TanStack Query. Mantenha estado local e efêmero no componente quando não precisar ser compartilhado.
- Mantenha stores e consultas próximos aos seus domínios, com interfaces pequenas; não transforme bibliotecas compartilhadas em depósitos de regras de negócio.
