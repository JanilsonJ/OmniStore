import React from 'react';
import { StyleSheet, View } from 'react-native';
import { space } from '@omnistore/ui';
import type { HomeShelfProps } from '../../shared/types/modules';
import { CategoryShortcuts } from './components/CategoryShortcuts';
import { DealsSection } from './components/DealsSection';
import { useCartCountReport } from './hooks/useCartCountReport';

/**
 * Expose `omnistore_loja/HomeShelf`. Vem do mesmo container do módulo da Loja e
 * usa a mesma store do carrinho: o contador aparece antes de a aba ser aberta.
 */
export function HomeShelf({ onOpen, onCartCountChange }: HomeShelfProps) {
  useCartCountReport(onCartCountChange);

  return (
    <View style={styles.shelf}>
      <CategoryShortcuts
        onSelect={category => onOpen({ screen: 'catalog', category })}
      />
      <DealsSection
        onOpenProduct={productId => onOpen({ screen: 'product', productId })}
        onSeeAll={() => onOpen({ screen: 'catalog' })}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  shelf: { gap: space[4] },
});
