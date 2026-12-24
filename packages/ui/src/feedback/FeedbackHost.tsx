import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { space } from '../tokens/spacing';
import { toastStore } from './toast';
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
  const current = useToast();
  const insets = useSafeAreaInsets();

  if (!current) return null;

  return (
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
      <ToastView
        key={current.id}
        message={current.message}
        action={current.action}
        onDismiss={() => toastStore.dismiss(current.id)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  host: { position: 'absolute' },
});
