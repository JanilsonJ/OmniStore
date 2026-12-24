/**
 * Valor no formato brasileiro, como "R$ 1.234,50". Feito à mão para não
 * depender do suporte a `Intl` de cada motor JavaScript.
 */
export function formatMoney(value: number): string {
  const cents = Math.round(Math.abs(value) * 100);
  const units = String(Math.floor(cents / 100)).replace(
    /\B(?=(\d{3})+$)/g,
    '.',
  );
  const decimals = String(cents % 100).padStart(2, '0');
  const sign = value < 0 && cents > 0 ? '-' : '';

  // Espaço inquebrável: o "R$" não fica sozinho no fim de uma linha.
  return `${sign}R$\u00A0${units},${decimals}`;
}
