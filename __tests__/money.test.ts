import { formatMoney } from '../src/shared/utils/money';

// O "R$" é separado por espaço inquebrável.
const money = (text: string) => text.replace(' ', '\u00A0');

test('formata em pt-BR, com vírgula decimal e ponto de milhar', () => {
  expect(formatMoney(9.99)).toBe(money('R$ 9,99'));
  expect(formatMoney(0)).toBe(money('R$ 0,00'));
  expect(formatMoney(5)).toBe(money('R$ 5,00'));
  expect(formatMoney(1234567.5)).toBe(money('R$ 1.234.567,50'));
});

test('arredonda para centavos e não gera zero negativo', () => {
  expect(formatMoney(999.999)).toBe(money('R$ 1.000,00'));
  expect(formatMoney(-12.3)).toBe(`-${money('R$ 12,30')}`);
  expect(formatMoney(-0.001)).toBe(money('R$ 0,00'));
});
