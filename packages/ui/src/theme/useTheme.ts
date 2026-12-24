import { useColorScheme } from 'react-native';
import { Colors, darkColors, lightColors } from '../tokens/colors';

export type Theme = { colors: Colors };

const light: Theme = { colors: lightColors };
const dark: Theme = { colors: darkColors };

/**
 * Tema conforme o esquema de cores do aparelho (ou `Appearance.setColorScheme`).
 * Sem Context: o valor vem do React Native, então não depende de um provider
 * criado pela mesma cópia do pacote.
 */
export function useTheme(): Theme {
  return useColorScheme() === 'dark' ? dark : light;
}
