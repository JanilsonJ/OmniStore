import type { ViewStyle } from 'react-native';

/** O que quem usa um componente pode ajustar: posição e largura, nunca aparência. */
export type LayoutStyle = Pick<
  ViewStyle,
  'margin' | 'marginTop' | 'marginBottom' | 'flex' | 'alignSelf' | 'width'
>;

/** Alvo de toque mínimo, em dp. */
export const MIN_TOUCH_TARGET = 48;

/** Alturas mínimas de botões e campos, em dp. */
export const controlHeight = { sm: 40, md: 48, lg: 56 } as const;

export const BORDER_WIDTH = 1;

export const stateOpacity = { pressed: 0.8, disabled: 0.5 } as const;

/** Enfeites sobre superfícies coloridas, que não podem competir com o texto. */
export const decorationOpacity = 0.3;

export const appBarHeight = 56;

/** Rolagem, em dp, em que o título grande termina de encolher. */
export const appBarCollapseDistance = 48;

/** A partir desta largura, em dp, a tela é "média": trilho e mais colunas. */
export const MEDIUM_WIDTH = 600;

/** Largura máxima de formulários e painéis em telas largas, em dp. */
export const contentMaxWidth = 480;

/** Altura mínima de uma linha de lista, em dp. */
export const listItemHeight = 64;

export const badgeSize = 18;

/** Arrasto lateral, em dp, a partir do qual soltar remove o item. */
export const swipeRemoveDistance = 110;

/** Quadro do ícone nos estados de vazio e de erro. */
export const stateIconSize = 72;

/** Medidas da barra de abas flutuante, em dp. */
export const floatingTabBar = {
  height: 68,
  /** Altura ao rolar, sem rótulos; as abas continuam com 48 dp de alvo. */
  compactHeight: 58,
  /** Fração da largura que a barra encolhida ocupa. */
  compactWidthRatio: 0.8,
  sideMargin: 16,
  /** Distância acima da barra do sistema, com o mínimo abaixo. */
  bottomGap: 8,
  minBottom: 16,
  /** Folga entre o fim do conteúdo e o topo da barra. */
  contentGap: 16,
  /** Folga entre a borda da barra e a pílula. */
  itemInset: 4,
  /** Largura da aba ativa no estilo expansível, em múltiplos das outras. */
  expandedWeight: 2.2,
  maxWidth: 480,
} as const;

/** Medidas do trilho lateral, que substitui a barra em telas largas. */
export const navRail = { width: 84, itemHeight: 60 } as const;
