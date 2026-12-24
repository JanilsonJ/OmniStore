import React, { ReactNode } from 'react';
import { KeyboardAvoidingView, StyleSheet, View } from 'react-native';
import { useTheme } from '../theme/useTheme';
import { contentMaxWidth } from '../tokens/layout';
import { space } from '../tokens/spacing';
import { Screen } from './Screen';

export type FormScreenProps = {
  children: ReactNode;
  /**
   * Cabeçalho fixo, como um `AppBar`. Passe por aqui, e não pelo `header` do
   * navegador, para o cálculo do espaço do teclado continuar certo.
   */
  header?: ReactNode;
};

/**
 * Tela de formulário: rola, encolhe quando o teclado abre e limita a largura em
 * telas largas. Use `marginTop: 'auto'` para prender algo ao rodapé enquanto
 * houver espaço.
 */
export function FormScreen({ children, header }: FormScreenProps) {
  const { colors } = useTheme();

  return (
    <View style={[styles.fill, { backgroundColor: colors.bg }]}>
      {header}
      {/* Edge-to-edge: o Android não redimensiona a janela pelo teclado. */}
      <KeyboardAvoidingView behavior="padding" style={styles.fill}>
        <Screen safeTop={!header} scroll bottom="system">
          <View style={styles.column}>{children}</View>
        </Screen>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  column: {
    flexGrow: 1,
    width: '100%',
    maxWidth: contentMaxWidth,
    alignSelf: 'center',
    padding: space[6],
  },
});
