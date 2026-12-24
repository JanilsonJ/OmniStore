import { apiRequest } from '../../../shared/utils/api';
import { Coupon, UserCartsResponse } from '../types/loyalty';

// Lista simulada de benefícios (futuramente você pode trocar pela URL do Custom Response da DummyJSON)
const AVAILABLE_COUPONS: Coupon[] = [
  {
    id: 'cp-1',
    code: 'OMNI10',
    title: '10% OFF na Loja',
    description: 'Válido para qualquer categoria de produtos.',
    pointsCost: 500,
    discount: { kind: 'percent', percent: 10 },
  },
  {
    id: 'cp-2',
    code: 'FRETEGRATIS',
    title: 'Frete Grátis Expresso',
    description:
      'Em pedidos a partir de R$ 100. Esta demonstração não cobra frete: o total não muda.',
    pointsCost: 1000,
    discount: { kind: 'freeShipping' },
    minSubtotal: 100,
  },
  {
    id: 'cp-3',
    code: 'TECH50',
    title: 'R$ 50 de Desconto',
    description: 'Desconto direto em celulares e notebooks.',
    pointsCost: 2500,
    discount: { kind: 'amount', value: 50 },
    categories: ['smartphones', 'laptops'],
  },
];

export const fidelidadeService = {
  async getUserCartsHistory(userId: number): Promise<UserCartsResponse> {
    return apiRequest<UserCartsResponse>(`/carts/user/${userId}`);
  },

  async getAvailableCoupons(): Promise<Coupon[]> {
    return AVAILABLE_COUPONS;
  },
};
