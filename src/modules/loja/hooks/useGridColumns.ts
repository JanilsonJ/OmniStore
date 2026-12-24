import { useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  LARGE_FONT_SCALE,
  MEDIUM_WIDTH,
  space,
  useRailInset,
} from '@omnistore/ui';

const EXPANDED_WIDTH = 840;

/** Espaço entre os cartões e nas laterais da grade. */
export const GRID_GAP = space[3];
export const GRID_MARGIN = space[4];

function columnsFor(width: number, fontScale: number): number {
  const largeFont = fontScale > LARGE_FONT_SCALE;
  if (width < MEDIUM_WIDTH) return largeFont ? 1 : 2;
  // Numa tela larga, uma coluna só faria um cartão maior que a tela.
  if (largeFont) return 2;
  return width < EXPANDED_WIDTH ? 3 : 4;
}

/**
 * Colunas e largura de cada cartão. A largura é fixa para um último cartão
 * sozinho na linha não esticar.
 */
export function useGridColumns() {
  const { width, fontScale } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const rail = useRailInset();
  const available = width - insets.left - insets.right - rail;
  const columns = columnsFor(available, fontScale);
  const itemWidth = Math.floor(
    (available - 2 * GRID_MARGIN - (columns - 1) * GRID_GAP) / columns,
  );

  return { columns, itemWidth };
}
