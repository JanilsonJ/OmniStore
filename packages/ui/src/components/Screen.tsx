import React, { ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRailInset, useTabBarInset } from '../chrome/tabBarChrome';
import { useTheme } from '../theme/useTheme';

export type ScreenProps = {
  children: ReactNode;
  /** Para telas sem AppBar: o conteúdo começa abaixo da barra de status. */
  safeTop?: boolean;
  /** Rola o conteúdo e aceita toques com o teclado aberto. */
  scroll?: boolean;
  /**
   * Espaço reservado embaixo:
   * - `tabBar`: tela que convive com a barra de abas;
   * - `system`: tela de foco, sem a barra nem o trilho. Não depende do inset
   *   publicado, que só muda depois do primeiro quadro e faria o rodapé pular;
   * - `none`: uma lista interna reserva o espaço com `useTabBarInset`.
   */
  bottom?: 'tabBar' | 'system' | 'none';
};

/** Base de uma tela: fundo do tema, áreas seguras e espaço da barra de abas. */
export function Screen({
  children,
  safeTop = false,
  scroll = false,
  bottom = 'tabBar',
}: ScreenProps) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const tabBarInset = useTabBarInset();
  const railInset = useRailInset();
  const paddingBottom = {
    tabBar: Math.max(tabBarInset, insets.bottom),
    system: insets.bottom,
    none: 0,
  }[bottom];
  const frame = {
    backgroundColor: colors.bg,
    paddingTop: safeTop ? insets.top : 0,
    paddingLeft: insets.left + (bottom === 'system' ? 0 : railInset),
    paddingRight: insets.right,
  };

  if (scroll) {
    return (
      <View style={[styles.fill, frame]}>
        <ScrollView
          contentContainerStyle={[styles.content, { paddingBottom }]}
          keyboardShouldPersistTaps="handled"
        >
          {children}
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={[styles.fill, frame, { paddingBottom }]}>{children}</View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  content: { flexGrow: 1 },
});
