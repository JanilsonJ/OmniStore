import { BORDER_WIDTH, floatingTabBar } from '@omnistore/ui';

export type Slot = { start: number; width: number };

/** Largura da barra, já descontadas as margens. */
export function barWidth(availableWidth: number, compact: boolean): number {
  const full = Math.min(
    availableWidth - 2 * floatingTabBar.sideMargin,
    floatingTabBar.maxWidth,
  );

  return compact ? Math.round(full * floatingTabBar.compactWidthRatio) : full;
}

/** Espaço das abas dentro da borda e da folga da barra. */
export function contentWidth(width: number): number {
  return width - 2 * (BORDER_WIDTH + floatingTabBar.itemInset);
}

/**
 * Posição de cada aba. Com `expanded`, a ativa fica mais larga para caber o
 * rótulo ao lado do ícone.
 */
export function computeSlots(
  width: number,
  count: number,
  activeIndex: number,
  expanded: boolean,
): Slot[] {
  const weights = Array.from({ length: count }, (_, index) =>
    expanded && index === activeIndex ? floatingTabBar.expandedWeight : 1,
  );
  const unit = width / weights.reduce((sum, weight) => sum + weight, 0);
  let start = 0;

  return weights.map(weight => {
    const slot = { start, width: unit * weight };
    start += slot.width;
    return slot;
  });
}
