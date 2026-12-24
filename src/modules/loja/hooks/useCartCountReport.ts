import { useEffect } from 'react';
import { selectCartCount, useCartStore } from '../store/useCartStore';

/** Mantém o contador do host em dia com o carrinho. */
export function useCartCountReport(onChange?: (count: number) => void) {
  const count = useCartStore(selectCartCount);

  useEffect(() => {
    onChange?.(count);
  }, [count, onChange]);
}
