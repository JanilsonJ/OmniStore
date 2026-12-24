import type { TextStyle } from 'react-native';

// Fonte do sistema por enquanto: a Manrope é asset nativo e exige novo APK.
export const typography = {
  display: { fontSize: 42, lineHeight: 48, fontWeight: '800' },
  title1: { fontSize: 30, lineHeight: 36, fontWeight: '800' },
  title2: { fontSize: 22, lineHeight: 28, fontWeight: '800' },
  title3: { fontSize: 18, lineHeight: 24, fontWeight: '800' },
  body: { fontSize: 15, lineHeight: 22, fontWeight: '500' },
  label: { fontSize: 14, lineHeight: 20, fontWeight: '700' },
  caption: { fontSize: 12, lineHeight: 16, fontWeight: '700' },
} satisfies Record<string, TextStyle>;

export type TextVariant = keyof typeof typography;
