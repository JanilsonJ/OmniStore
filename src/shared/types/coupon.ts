/**
 * O cupom como atravessa a fronteira Fidelidade → host → Loja: só o que muda o
 * preço. Título, custo em pontos e textos ficam na Fidelidade.
 *
 * Todo campo aqui é regra de desconto. Uma Loja antiga não sabe aplicar uma
 * regra nova, então recusa o cupom inteiro (veja `parseCartCoupon`) em vez de
 * dar o desconto sem a restrição. Mudar este tipo exige publicar os dois.
 */
export type CartCoupon = {
  code: string;
  discount:
    | { kind: 'percent'; percent: number }
    | { kind: 'amount'; value: number }
    /** O app não cobra frete: não altera o total. */
    | { kind: 'freeShipping' };
  /** Subtotal mínimo do pedido, em reais. */
  minSubtotal?: number;
  /** Slugs de categoria da DummyJSON; sem a lista, vale para tudo. */
  categories?: string[];
};
