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
  },
  {
    id: 'cp-2',
    code: 'FRETEGRATIS',
    title: 'Frete Grátis Expresso',
    description: 'Entrega sem custo em compras acima de R$ 100.',
    pointsCost: 1000,
  },
  {
    id: 'cp-3',
    code: 'TECH50',
    title: 'R$ 50 de Desconto',
    description: 'Desconto direto em smartphones e laptops.',
    pointsCost: 2500,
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
