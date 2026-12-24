# Design system (omni-ui)

> **Status:** plano aprovado e implementado em 24/12/2026. Onde o código divergiu, e o que ficou pendente, está no [progresso](08-progresso.md). [Voltar ao índice](README.md).

![Componentes](img/componentes.png)

## Fundamentos

Nenhuma tela escreve cor, tamanho ou duração à mão. Cores são semânticas: o nome diz a função, não o tom, e por isso o tema escuro troca valores sem tocar em componente.

### Marca

Nome OmniStore. Símbolo: um anel (o conjunto) e um ponto solar (a recompensa). Proposta de estudo, sem relação com marcas reais.

Personalidade: **clara** (preço e saldo sem enfeite), **calorosa** (frases diretas, na segunda pessoa) e **honesta** (o que é simulado é dito).

### Cor

52 pares (26 por tema) foram calculados por script; todos cumprem 4,5:1 para texto e 3:1 para contorno.

| Token | Uso | Claro | Escuro | Contraste claro · escuro |
| --- | --- | --- | --- | --- |
| `bg` | Fundo da tela | #F5F5F8 | #0E0F17 | — |
| `surface` | Cartões, barras, sheets | #FFFFFF | #181A27 | — |
| `muted` | Campo de busca, área de imagem, skeleton | #ECEDF3 | #232639 | — |
| `border` | Divisor decorativo | #DDDFE8 | #30344A | — |
| `borderStrong` | Contorno de campo e botão outline | #7F849B | #737893 | 3,7:1 · 4,0:1<br>sobre surface |
| `text` | Texto principal e preço | #14162B | #F1F2F8 | 16,4:1 · 17,1:1<br>sobre bg |
| `textMuted` | Texto de apoio | #555A70 | #AAAFC6 | 6,3:1 · 8,8:1<br>sobre bg |
| `primary` | Ação principal e seleção | #3D3AD1 | #A9A7FF | 7,7:1 · 7,9:1<br>sobre surface |
| `onPrimary` | Texto sobre primary | #FFFFFF | #15132F | 7,7:1 · 8,3:1<br>sobre primary |
| `onPrimarySoft` | Botão secundário | #2C29A8 | #D3D2FF | 9,0:1 · 9,8:1<br>sobre primarySoft |
| `sun` | Acento de fidelidade (sempre com onSun) | #FFC940 | #FFC940 | 10,7:1 · 10,7:1<br>onSun sobre sun |
| `sunText` | Texto de fidelidade em fundo claro | #7A5200 | #FFD773 | 6,3:1 · 10,1:1<br>sobre sunSoft |
| `success` | Desconto e confirmação | #0A7445 | #62D6A0 | 5,1:1 · 7,9:1<br>sobre successSoft |
| `danger` | Erro, remoção e badge | #B8271C | #FF8F85 | 5,5:1 · 7,0:1<br>sobre dangerSoft |
| `hero` | Cartão de saldo (com onHero) | #25227A | #2E2B8C | 13,2:1 · 11,4:1<br>onHero sobre hero |

### Tipografia

Fonte: Manrope (OFL), pesos 500, 600, 700 e 800, com algarismos tabulares. Como asset nativo, entra no binário do host; sem recompilar, use a fonte do sistema com a mesma escala. O texto acompanha a preferência do aparelho; limite `maxFontSizeMultiplier` apenas em abas e badges.

| Estilo | Tamanho/linha | Peso | Uso |
| --- | --- | --- | --- |
| `display` | 42/48 | 800 | Saldo de pontos |
| `title1` | 30/36 | 800 | Boas-vindas, preço no produto |
| `title2` | 22/28 | 800 | Título de produto e de estado |
| `title3` | 18/24 | 800 | Seção e AppBar |
| `body` | 15/22 | 500 | Texto corrido e campos |
| `label` | 14/20 | 700 | Rótulos, chips, botões pequenos |
| `caption` | 12/16 | 700 | Apoio e abas (mínimo do sistema) |

### Espaço, forma e profundidade

Espaçamento em base 4: `space.1` 4 · `space.2` 8 · `space.3` 12 · `space.4` 16 · `space.5` 20 · `space.6` 24 · `space.8` 32 · `space.12` 48 (dp).

| Raio | Valor | Uso |
| --- | --- | --- |
| `sm` | 10 | badge |
| `md` | 12 | campo |
| `lg` | 14 | botão |
| `xl` | 18 | cartão |
| `2xl` | 28 | sheet |
| `full` | 999 | chip e barra |

| Elevação | `boxShadow` | Uso |
| --- | --- | --- |
| `e0` | nenhuma | cartão com borda |
| `e1` | `0 2px 8px rgba(20,22,43,0.10)` | barra com rolagem |
| `e2` | `0 10px 28px rgba(8,9,24,0.28)` | barra de abas, toast e sheet |

No escuro, a elevação se expressa por superfície mais clara; a sombra quase não aparece.

### Movimento

Motor proposto: Reanimated. Curvas, mapa de transições e movimento reduzido estão na página de movimento.

| Token | Valor | Uso |
| --- | --- | --- |
| `motion.press` | 90 ms | Pressionar |
| `motion.fast` | 160 ms | Saídas e fades |
| `motion.base` | 240 ms | Troca de aba e listas |
| `motion.screen` | 320 ms | Telas e painéis |
| `motion.hero` | 360 ms | Elemento compartilhado |
| `motion.celebrate` | 600 ms | Só confirmação de pedido e resgate |
| `spring.snappy · gentle · bouncy` | molas | Pílula da barra, sheet, contador |

### Ícones

Desenhados para o projeto em grade de 24, traço 1,8 e pontas arredondadas; no app, cada um vira um caminho em `react-native-svg` (15.16.2 ou mais novo; há relato de usuários de que a 15.16.0 não compila no Android com RN 0.89). Ícone decorativo fica oculto do TalkBack; ícone sozinho em botão exige rótulo.

`home` `bag` `gift` `user` `search` `cart` `star` `back` `next` `down` `plus` `minus` `trash` `close` `check` `sliders` `sort` `ticket` `eye` `lock` `truck` `shield` `refresh` `wifiOff` `plug` `logout` `info` `alert` `clock` `layers` `phone` `laptop` `headphones` `shoe` `handbag` `spark`

Os desenhos (caminhos SVG) estão em [`tokens/icones.json`](tokens/icones.json).

### Tela e layout

| Regra | Valor |
| --- | --- |
| Margem lateral | 16 dp (24 dp em formulários de entrada) |
| Alvo de toque | Mínimo 48 × 48 dp; separação de 8 dp entre alvos |
| Compacto (largura < 600 dp) | Barra de abas flutuante embaixo; catálogo em 2 colunas; 1 coluna se a fonte passar de 1,5 |
| Médio e expandido (≥ 600 dp) | Trilho lateral flutuante; 3 a 4 colunas; formulários com largura máxima de 480 dp |
| Áreas seguras | Topo, base e laterais vêm de useSafeAreaInsets; nada de valor fixo |

Cores dos dois temas em [`tokens/cores.json`](tokens/cores.json).

## Componentes

A construir só com primitivas do React Native (View, Text, Pressable, TextInput, Image, Modal, FlatList, Animated). Fora eles, o renderizador de SVG e, para animação e gestos, Reanimated e Gesture Handler. Nenhuma biblioteca de componentes.

### Ações

- **Button:** `primary`, `secondary`, `outline`, `ghost`, `danger`, `sun`; alturas 40, 48 e 56; `loading` mantém a largura.
- **IconButton, Chip e QuantityStepper:** `accessibilityLabel` obrigatório no tipo. Chip selecionado muda fundo e estado, não só a cor do texto. No stepper, quantidade 1 mostra lixeira.

### Entradas

- **TextField:** rótulo sempre visível (placeholder não substitui). O erro diz como resolver e é anunciado pelo leitor de tela.
- **SearchBar e SegmentedControl:** busca com debounce de 300 ms e botão explícito quando em foco.

### Navegação

- **AppBar:** header das stacks de cada domínio.
- **FloatingTabBar:** pertence ao host e entra pela propriedade `tabBar` do navegador de abas. Especificação em [05-movimento.md](05-movimento.md).

### Exibição (primitivas do sistema)

- **PriceTag, Badge, Rating:** o preço é o maior item; desconto vem com sinal e número, não só cor.
- **ListItem e Card:** linha de 64 dp com ícone, título, apoio e acessório.
- **Skeleton:** repete o formato do conteúdo; aparece só se passar de 1 s.

### Componentes de domínio (ficam nos remotes, montados com o sistema)

- **ProductCard (Loja):** conhece o tipo `Product`; por isso não entra no omni-ui.
- **CouponTicket (Fidelidade):** disponível, resgatado e sem saldo, com o quanto falta.
- **PointsCard (Fidelidade):** completo na aba; compacto como widget no Início.

### Retorno e estados

- **Toast:** um por vez, 4 a 6 s, no máximo uma ação. Com ação e TalkBack ativo, não expira.
- **BottomSheet e Dialog:** `Modal` do React Native; fecha no Voltar, no X e no fundo; nunca empilha.

### EmptyState e ErrorState

Variações: carrinho vazio, sem conexão e módulo indisponível, sempre com uma ação.

## Integração

Compatibilidade entre componentes vem de um vocabulário único, de camadas que só dependem para baixo e de um contrato que o TypeScript consegue cobrar.

### Camadas

Uma camada nunca importa a de cima. O omni-ui não conhece `Product`, `Coupon`, Query nem Zustand.

```mermaid
flowchart LR
  T[1. Tokens<br/>cor, tipo, espaço] --> P[2. Primitivas<br/>Text, Icon, Surface, Motion] --> C[3. Componentes<br/>Button, TextField, Sheet] --> D[4. De domínio<br/>ProductCard, CouponTicket] --> S[5. Telas<br/>Catálogo, Extrato]
```

As camadas 1 a 3 formam o omni-ui (compartilhado); as camadas 4 e 5 ficam em cada domínio e no host.

### Mesmo vocabulário em todos os componentes

| Propriedade | Valores | Regra |
| --- | --- | --- |
| `variant` | primary · secondary · outline · ghost | Muda a aparência, nunca o comportamento |
| `tone` | neutral · success · danger · loyalty | Significado; combina com qualquer variant permitida |
| `size` | sm · md · lg | Só altera medida; alvo nunca abaixo de 48 dp |
| `disabled · loading` | boolean | loading implica disabled e accessibilityState busy |
| `leading · trailing` | IconName ou nó | Mesmos nomes em Button, TextField, Chip e ListItem |
| `onPress` | () => void | Nunca onClick, onTap ou onSelect para a mesma ação |
| `style` | LayoutStyle | Só margem, flex e largura: o tipo não aceita cor nem fonte |
| `testID · accessibilityLabel` | string | Rótulo obrigatório quando não há texto visível |

### Assinaturas do plano (as do código podem diferir)

```ts
// Button.tsx
type LayoutStyle = Pick<ViewStyle,
  'margin' | 'marginTop' | 'marginBottom' |
  'flex' | 'alignSelf' | 'width'>;

export type ButtonProps = {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary'
          | 'outline' | 'ghost';
  tone?: 'neutral' | 'danger' | 'loyalty';
  size?: 'sm' | 'md' | 'lg';
  leading?: IconName;
  trailing?: IconName;
  loading?: boolean;
  disabled?: boolean;
  style?: LayoutStyle;
  testID?: string;
};
```

```ts
// theme.ts: sem Context próprio
export function useTheme() {
  const scheme = useColorScheme();
  return scheme === 'dark' ? dark : light;
}
// troca manual, no Perfil (host):
Appearance.setColorScheme('dark'); // 'auto'

// feedback.ts: uma instância só
export const toast = {
  show(options: {
    message: string;
    action?: { label: string;
               onPress: () => void };
  }): void;
};
// <FeedbackHost /> é montado pelo App

// espaço da barra flutuante
export function useTabBarInset(): number;
```

### Quem usa o quê

| Componente | Host | Loja | Fidelidade |
| --- | --- | --- | --- |
| Screen, Text, Icon, Button | sim | sim | sim |
| TextField | Login, Cadastro | — | — |
| SearchBar, Chip, Stepper | atalho de busca | sim | — |
| PriceTag, Rating | — | sim | — |
| SegmentedControl | tema | — | extrato e cupons |
| BottomSheet | sair | filtros | resgate |
| FeedbackHost (toast) | monta | chama | chama |
| FloatingTabBar, NavRail | só o host | — | — |
| useTabBarInset | publica | lê | lê |
| Skeleton, EmptyState, ErrorState | remote fora do ar | sim | sim |

### Pronto de verdade: checklist por componente

- Usa somente tokens; busca por "#" no componente não acha nada
- Claro e escuro conferidos
- Alvo ≥ 48 dp
- Papel, rótulo e estado para o TalkBack

- Fonte 1,3 e 2,0 sem cortar texto
- Respeita "remover animações"
- Teste com react-test-renderer do comportamento
- Exemplo na tela de galeria (só em __DEV__)
