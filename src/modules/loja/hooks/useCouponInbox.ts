import { useEffect } from 'react';
import { toast } from '@omnistore/ui';
import type { CartCoupon } from '../../../shared/types/coupon';
import { parseCartCoupon } from '../../../shared/utils/parseCartCoupon';
import { couponNote, evaluateCoupon } from '../pricing/coupon';
import { useCartStore } from '../store/useCartStore';
import type { CartItem } from '../types/product';

/** Diz na hora se o cupom já vale ou o que falta para valer. */
function receivedMessage(items: CartItem[], coupon: CartCoupon): string {
  const saved = `Cupom ${coupon.code} guardado no carrinho.`;
  if (items.length === 0) return `${saved} Adicione produtos para usar.`;

  const outcome = evaluateCoupon(items, coupon);
  const note = couponNote(coupon, outcome);
  const headline =
    outcome.status === 'applied' ? `Cupom ${coupon.code} aplicado.` : saved;
  return note ? `${headline} ${note}` : headline;
}

/**
 * Recebe o cupom entregue pelo host. Ele chega por uma prop de outro build, por
 * isso é validado aqui antes de entrar no carrinho.
 */
export function useCouponInbox(
  userId: number | undefined,
  incoming: unknown,
  onReceived: (() => void) | undefined,
) {
  useEffect(() => {
    if (userId !== undefined) useCartStore.getState().keepCouponFor(userId);
  }, [userId]);

  useEffect(() => {
    if (incoming === undefined) return;

    const coupon = parseCartCoupon(incoming);
    if (coupon) {
      const { items, applyCoupon } = useCartStore.getState();
      applyCoupon(coupon, userId);
      toast.show({ message: receivedMessage(items, coupon) });
    } else {
      toast.show({
        message: 'Esta versão da Loja não reconhece o cupom. Atualize o app.',
      });
    }
    onReceived?.();
  }, [incoming, userId, onReceived]);
}
