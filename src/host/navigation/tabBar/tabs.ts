import type { IconName } from '@omnistore/ui';

export type TabName = 'Inicio' | 'Loja' | 'Fidelidade' | 'Perfil';

export const TABS: Record<TabName, { label: string; icon: IconName }> = {
  Inicio: { label: 'Início', icon: 'home' },
  Loja: { label: 'Loja', icon: 'bag' },
  Fidelidade: { label: 'Fidelidade', icon: 'gift' },
  Perfil: { label: 'Perfil', icon: 'user' },
};

/** Ex.: "Loja, 3 itens no carrinho, aba 2 de 4". */
export function tabAccessibilityLabel(
  name: TabName,
  cartCount: number,
  position: number,
  total: number,
): string {
  const cart =
    name === 'Loja' && cartCount > 0
      ? `, ${cartCount} ${cartCount === 1 ? 'item' : 'itens'} no carrinho`
      : '';

  return `${TABS[name].label}${cart}, aba ${position} de ${total}`;
}
