import type { TextStyle } from 'react-native';

// Nome registrado no MainApplication (res/font/manrope.xml), que também resolve
// o peso. Num APK sem a fonte, o Android usa a do sistema com a mesma escala.
export const fontFamily = 'Manrope';

// Algarismos tabulares: preço e saldo não "dançam" quando o número muda.
const base: TextStyle = { fontFamily, fontVariant: ['tabular-nums'] };

export const typography = {
  display: { ...base, fontSize: 42, lineHeight: 48, fontWeight: '800' },
  title1: { ...base, fontSize: 30, lineHeight: 36, fontWeight: '800' },
  title2: { ...base, fontSize: 22, lineHeight: 28, fontWeight: '800' },
  title3: { ...base, fontSize: 18, lineHeight: 24, fontWeight: '800' },
  body: { ...base, fontSize: 15, lineHeight: 22, fontWeight: '500' },
  label: { ...base, fontSize: 14, lineHeight: 20, fontWeight: '700' },
  caption: { ...base, fontSize: 12, lineHeight: 16, fontWeight: '700' },
} satisfies Record<string, TextStyle>;

export type TextVariant = keyof typeof typography;

/** Acima desta escala de fonte, o que fica lado a lado passa para uma coluna. */
export const LARGE_FONT_SCALE = 1.5;

/** Teto do tamanho de fonte só em abas e badges, que têm espaço fixo. */
export const COMPACT_FONT_SCALE_LIMIT = 1.2;
