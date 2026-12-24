# Telas propostas

> **Status:** plano aprovado e implementado em 24/12/2026. Onde o código divergiu, e o que ficou pendente, está no [progresso](08-progresso.md). [Voltar ao índice](README.md).

São mockups em HTML, não capturas do app. Medidas em dp numa tela de 411 × 869 (Galaxy Note10+). Sombra, fonte e rolagem podem diferir no aparelho. Fotos e dados são da DummyJSON.

## Acesso, Início e Perfil

![Login, cadastro, Início claro, escuro e anatomia, Perfil](img/telas-acesso-inicio.png)

- **Início** é composto por widgets expostos pelos remotes: saldo (`omnistore_fidelidade/PointsSummary`) e categorias e ofertas (`omnistore_loja/HomeShelf`). A última imagem do Início marca o que vem de cada build.
- **Perfil** reúne o tema, o diagnóstico de federação (só em desenvolvimento) e o "Sair".

## Loja

![Catálogo, busca, resultados, filtros, produto, carrinho, desfazer, revisão e confirmação](img/telas-loja.png)

- Filtros em bottom sheet; produto é página própria.
- Adicionar ao carrinho avisa por toast, sem `Alert`.
- Remover tem "Desfazer"; a compra passa por "Revisar pedido".
- Produto, carrinho e revisão escondem a barra de abas.

## Fidelidade

![Extrato, cupons e resgate](img/telas-fidelidade.png)

O código do cupom só aparece depois do resgate, e o cupom resgatado pode ser usado no carrinho por um contrato mediado pelo host.

## Carregando, vazio e falha

![Skeleton, carrinho vazio, sem rede e remote fora do ar](img/telas-estados.png)

## Telas largas (≥ 600 dp)

![Catálogo com trilho lateral flutuante e quatro colunas](img/tela-larga.png)
