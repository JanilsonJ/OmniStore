// Contratos entre host e domínios: só o que cada domínio realmente usa.
import type { CartCoupon } from './coupon';

export interface LojaModuleProps {
  onCartCountChange?: (count: number) => void;
  /**
   * `true` em telas de foco (busca, produto, carrinho, revisão e confirmação),
   * para o host esconder a barra de abas. O remote deve voltar para `false` ao ser desmontado, inclusive por
   * erro, senão a barra não reaparece.
   */
  onFocusModeChange?: (focused: boolean) => void;
  /**
   * Pede ao host que abra o Início, depois de um pedido. A Loja não conhece as
   * abas; sem esta prop, o atalho não aparece.
   */
  onOpenHome?: () => void;
  /** Conta atual: um cupom aplicado por outra conta sai do carrinho. */
  userId?: number;
  /**
   * Entrega de um cupom para o carrinho, não o cupom em uso: a Loja valida,
   * guarda na própria store e chama `onCouponReceived`, para o host esquecer.
   */
  coupon?: CartCoupon;
  onCouponReceived?: () => void;
  /**
   * Pede ao host os cupons, para trocar o do carrinho. Sem esta prop, o atalho
   * não aparece.
   */
  onOpenCoupons?: () => void;
}

export interface FidelidadeModuleProps {
  userId: number;
  /** "Usar na Loja". Sem esta prop, o botão não aparece. */
  onUseCoupon?: (coupon: CartCoupon) => void;
  /** Pedido para abrir a tela de cupons; responda com `onCouponsShown`. */
  showCoupons?: boolean;
  onCouponsShown?: () => void;
}
