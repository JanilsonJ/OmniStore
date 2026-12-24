import { useCallback } from 'react';
import type { ViewInstance } from 'react-native';
import { toast } from '@omnistore/ui';
import { useFlyToCart } from '../components/FlyToCart';
import { useCartStore } from '../store/useCartStore';
import type { Product } from '../types/product';

/**
 * Põe no carrinho, leva a miniatura de `source` (o controle tocado) até o botão
 * do carrinho e avisa, com o atalho para ele. Com um `openCart` estável, a
 * função devolvida também é, e os cartões não renderizam de novo à toa.
 */
export function useAddToCart(openCart: () => void) {
  const addItem = useCartStore(state => state.addItem);
  const fly = useFlyToCart();

  return useCallback(
    (product: Product, source: ViewInstance | null) => {
      addItem(product);
      fly(source, product.thumbnail);
      toast.show({
        message: `${product.title} foi para o carrinho.`,
        action: { label: 'Ver carrinho', onPress: openCart },
      });
    },
    [addItem, fly, openCart],
  );
}
