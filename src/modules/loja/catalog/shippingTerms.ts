/**
 * Envio, garantia e devolução vêm da DummyJSON como frases em inglês de um
 * conjunto pequeno. Uma frase nova aparece como a API mandou.
 */
const SHIPPING: Record<string, string> = {
  'Ships overnight': 'Envio em um dia',
  'Ships in 1-2 business days': 'Envio em 1 a 2 dias úteis',
  'Ships in 3-5 business days': 'Envio em 3 a 5 dias úteis',
  'Ships in 1 week': 'Envio em 1 semana',
  'Ships in 2 weeks': 'Envio em 2 semanas',
  'Ships in 1 month': 'Envio em 1 mês',
};

const WARRANTY: Record<string, string> = {
  'No warranty': 'Sem garantia',
  '1 week warranty': 'Garantia de 1 semana',
  '1 month warranty': 'Garantia de 1 mês',
  '3 months warranty': 'Garantia de 3 meses',
  '6 months warranty': 'Garantia de 6 meses',
  '1 year warranty': 'Garantia de 1 ano',
  '2 year warranty': 'Garantia de 2 anos',
  '3 year warranty': 'Garantia de 3 anos',
  '5 year warranty': 'Garantia de 5 anos',
  'Lifetime warranty': 'Garantia vitalícia',
};

const RETURNS: Record<string, string> = {
  'No return policy': 'Sem política de devolução',
  '7 days return policy': 'Devolução em até 7 dias',
  '30 days return policy': 'Devolução em até 30 dias',
  '60 days return policy': 'Devolução em até 60 dias',
  '90 days return policy': 'Devolução em até 90 dias',
};

export const shippingLabel = (text: string) => SHIPPING[text] ?? text;
export const warrantyLabel = (text: string) => WARRANTY[text] ?? text;
export const returnPolicyLabel = (text: string) => RETURNS[text] ?? text;
