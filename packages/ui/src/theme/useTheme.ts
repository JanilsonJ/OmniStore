import { useColorScheme } from 'react-native';
import { Colors, darkColors, lightColors } from '../tokens/colors';

export type Theme = {
  colors: Colors;
  /** Para o que não é cor de token, como o estilo da barra de status. */
  isDark: boolean;
};

const light: Theme = { colors: lightColors, isDark: false };
const dark: Theme = { colors: darkColors, isDark: true };

/**
 * Tema conforme o esquema de cores do aparelho (ou `Appearance.setColorScheme`).
 * Sem Context: o valor vem do React Native, então não depende de um provider
 * criado pela mesma cópia do pacote.
 */
export function useTheme(): Theme {
  return useColorScheme() === 'dark' ? dark : light;
}
