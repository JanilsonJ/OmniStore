import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { space } from '../tokens/spacing';
import { toastStore } from './toast';
import { ToastMotion } from './ToastMotion';
import { ToastView } from './ToastView';
import { useToast } from './useToast';

// Altura da barra de abas atual do React Navigation, sem a área segura.
// Será substituída por useTabBarInset na próxima fase.
const CURRENT_TAB_BAR_HEIGHT = 49;

/**
 * Onde o feedback global aparece. O app monta um só, dentro do
 * `SafeAreaProvider` e depois da navegação, para ficar por cima dela.
 */
export function FeedbackHost() {
  const { current, setHeld, closable } = useToast();
  const insets = useSafeAreaInsets();
  const dismiss = () => current && toastStore.dismiss(current.id);

  return (
    // Fica montado mesmo vazio: a animação de saída precisa do contêiner.
    <View
      // Só o toast recebe toque; o resto da tela continua utilizável.
      pointerEvents="box-none"
      style={[
        styles.host,
        {
          bottom: insets.bottom + CURRENT_TAB_BAR_HEIGHT + space[3],
          left: insets.left + space[4],
          right: insets.right + space[4],
        },
      ]}
    >
      {current && (
        <ToastMotion
          key={current.id}
          onDismiss={dismiss}
          onDragChange={setHeld}
        >
          <ToastView
            message={current.message}
            action={current.action}
            closable={closable}
            onDismiss={dismiss}
          />
        </ToastMotion>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  // Altura fixa: se o contêiner encolhesse quando o toast sai da árvore, a
  // animação de saída saltaria para baixo.
  host: { position: 'absolute', top: 0, justifyContent: 'flex-end' },
});
