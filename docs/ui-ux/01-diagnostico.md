# Diagnóstico do app atual

> **Status:** proposta aprovada em 24/12/2026. **Nada disto foi implementado** no código. [Voltar ao índice](README.md).

Análise do código no commit `a4430b8`. Itens marcados como "provável" ainda precisam ser confirmados no aparelho.

Leitura completa de src/, App.tsx e da configuração nativa. A gravidade considera o efeito para quem usa o app, não o esforço de corrigir.

## Fluxo e usabilidade

| Problema | Gravidade | Evidência | Consequência | Correção |
| --- | --- | --- | --- | --- |
| Cabeçalho duplicado | Alta | Abas com header padrão + stacks dos domínios também com header (LojaNavigator, FidelidadeNavigator)<br>confirmado no código | Dois títulos empilhados em Produto, Carrinho e Cupons; perde-se cerca de 56 dp | Host usa headerShown: false nas abas de domínio; cada domínio desenha o seu AppBar |
| Busca pisca a cada tecla | Alta | useProductsQuery.ts:6 e CatalogScreen.tsx:22: sem debounce e sem placeholderData<br>confirmado no código | Uma requisição por letra; a lista some e vira spinner | Debounce de ~300 ms e placeholderData: keepPreviousData (API do Query v5) |
| Alert interrompe a compra | Média | ProductDetailScreen.tsx:23<br>confirmado no código | Cada item adicionado exige fechar um diálogo | Toast com "Ver carrinho" |
| Carrinho frágil | Alta | CartScreen.tsx: sem imagem e sem remover; quantidade 0 apaga<br>confirmado no código | Item some sem aviso e sem volta | Miniatura, stepper com lixeira e "Desfazer" |
| Compra em um toque | Média | CartScreen.tsx:22<br>confirmado no código | Sem revisão; o carrinho é zerado no OK | Tela "Revisar pedido" antes de confirmar |
| Cupom sem ciclo | Média | CouponsScreen.tsx:46 mostra o código antes do resgate; não há "meus cupons" nem uso na Loja<br>confirmado no código | Resgatar não muda nada que o usuário perceba | Código só após resgate; "Meus cupons"; aplicar no carrinho via contrato |
| Saldo viaja por parâmetro | Baixa | PointsStatementScreen.tsx:69 passa availablePoints; CouponsScreen.tsx:19 lê<br>confirmado no código | O número não se atualiza na tela de cupons | Derivar do cache do Query e da store |
| Início sem função | Média | HomeScreen.tsx:18 e 23: texto "Sessão persistida no MMKV" e "Sair" como único botão<br>confirmado no código | A primeira aba não leva a lugar nenhum | Início composto por widgets; "Sair" vai para Perfil |

## Formulários, tela e acessibilidade

| Problema | Gravidade | Evidência | Consequência | Correção |
| --- | --- | --- | --- | --- |
| Contraste insuficiente | Alta | Preço e "Finalizar Compra" 3,77:1; botão e código de cupom 3,19:1; cupom desabilitado 2,54:1<br>confirmado no código | Texto some sob sol ou para baixa visão | Tokens validados (mínimo 4,5:1) |
| Alvos pequenos | Alta | CartScreen.tsx:102: botões de 30 × 30 dp<br>confirmado no código | Toques errados; abaixo dos 48 dp do Android | Mínimo de 48 dp no IconButton |
| Sem rótulos para leitor de tela | Alta | Nenhum accessibilityLabel ou accessibilityRole em src/<br>confirmado no código | TalkBack lê "menos" e "mais" sem dizer do quê; emojis viram nome de aba | Rótulo obrigatório no tipo do componente |
| Teclado atrapalha | Média | RegisterScreen.tsx:37: ScrollView sem keyboardShouldPersistTaps; sem KeyboardAvoidingView, "próximo" ou mostrar senha<br>confirmado no código | O primeiro toque no botão só fecha o teclado | Componente Screen cuida de teclado e foco |
| Validação muda | Média | LoginScreen.tsx:23 e RegisterScreen.tsx:26: return silencioso<br>confirmado no código | O botão parece quebrado | Erro junto ao campo, dizendo como corrigir |
| Áreas seguras ignoradas | Média | Edge-to-edge ligado e nenhum uso de insets; Login e Cadastro sem header<br>provável: testar | Conteúdo sob a barra de status ou de gestos | Screen aplica insets |
| Login cortado em paisagem | Média | LoginScreen não rola e o Android não trava a orientação<br>provável: testar | Botão inalcançável com o aparelho deitado | Screen rolável |
| Preço em formato errado | Média | toFixed(2) em 6 pontos: "R$ 9.99"<br>confirmado no código | Em pt-BR o certo é "R$ 9,99" | formatMoney() único |
| Ícones em emoji | Baixa | MainTabNavigator.tsx:21<br>confirmado no código | Desenho muda por aparelho; não aceita cor | Conjunto próprio de ícones |
| Sem tema escuro nem tokens | Média | App.tsx força dark-content; 17 TouchableOpacity com estilo próprio<br>confirmado no código | Toda mudança visual é feita tela a tela | omni-ui |

## O que já está bom e deve ser preservado

### Fronteiras

Contratos pequenos entre host e domínios. O redesenho amplia o contrato, sem furar a fronteira.

### Falha isolada

`createRemoteComponent` já separa espera, erro e nova tentativa. Só a aparência precisa mudar.

### Estado

Query para servidor, Zustand para cliente, stores por domínio. Nada disso muda.

## Telas atuais

Reconstruídas a partir do código; **não são capturas do aparelho**.

![Telas atuais reconstruídas](img/antes.png)
