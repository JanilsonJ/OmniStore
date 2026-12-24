import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  useRailInset,
  useTabBarHidden,
  useTabBarInset,
} from '../chrome/tabBarChrome';
import { space } from '../tokens/spacing';
import { useFooterHeight } from './footerHeight';
import { toastStore } from './toast';
import { ToastMotion } from './ToastMotion';
import { ToastView } from './ToastView';
import { useToast } from './useToast';

/**
 * Onde o feedback global aparece. O app monta um só, dentro do
 * `SafeAreaProvider` e depois da navegação, para ficar por cima dela.
 */
export function FeedbackHost() {
  const { current, setHeld, closable } = useToast();
  const insets = useSafeAreaInsets();
  const tabBarInset = useTabBarInset();
  const tabBarHidden = useTabBarHidden();
  const footerHeight = useFooterHeight();
  const railInset = useRailInset();
  const railGap = tabBarHidden ? 0 : railInset;
  const systemGap = insets.bottom + space[3];
  // Com a barra à vista, o inset já passa por cima dela; sem ela, fica só a
  // folga acima da área do sistema.
  const barGap = tabBarHidden ? systemGap : Math.max(tabBarInset, systemGap);
  // O rodapé declarado fica logo acima da área do sistema.
  const bottom =
    footerHeight > 0 ? insets.bottom + footerHeight + space[2] : barGap;
  const dismiss = () => current && toastStore.dismiss(current.id);

  return (
    // Fica montado mesmo vazio: a animação de saída precisa do contêiner.
    <View
      // Só o toast recebe toque; o resto da tela continua utilizável.
      pointerEvents="box-none"
      // O Android 16 descontinuou o anúncio avulso: quem avisa o TalkBack é a
      // região, que precisa existir antes de o toast entrar.
      accessibilityLiveRegion="polite"
      collapsable={false}
      style={[
        styles.host,
        {
          bottom,
          left: insets.left + railGap + space[4],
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
