import React from 'react';
import type { ComponentType } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import type { StyleProp, ViewStyle } from 'react-native';
import { Button, space, Text, useTheme } from '@omnistore/ui';

/**
 * O que o host mostra no lugar do remote. São do host porque precisam existir
 * justamente quando o código remoto não está disponível.
 */
export type RemoteViews = {
  Loading: ComponentType;
  Unavailable: ComponentType<{ label: string; onRetry: () => void }>;
  /** Estilo da caixa do conteúdo que chegou; blocos não precisam. */
  contentStyle?: StyleProp<ViewStyle>;
};

function ScreenLoading() {
  const { colors } = useTheme();

  return (
    <View style={[styles.fill, { backgroundColor: colors.bg }]}>
      <ActivityIndicator
        size="large"
        color={colors.primary}
        accessibilityLabel="Carregando"
      />
    </View>
  );
}

function ScreenUnavailable({
  label,
  onRetry,
}: {
  label: string;
  onRetry: () => void;
}) {
  const { colors } = useTheme();

  return (
    <View style={[styles.fill, styles.message, { backgroundColor: colors.bg }]}>
      <Text variant="title3" align="center" accessibilityRole="header">
        {label} indisponível
      </Text>
      <Text color="textMuted" align="center">
        Não foi possível carregar este módulo.
      </Text>
      <Button
        label="Tentar novamente"
        leading="refresh"
        onPress={onRetry}
        style={styles.retry}
      />
    </View>
  );
}

/** Para um módulo que ocupa a tela inteira. */
export const screenViews: RemoteViews = {
  Loading: ScreenLoading,
  Unavailable: ScreenUnavailable,
  contentStyle: { flex: 1 },
};

const styles = StyleSheet.create({
  fill: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  message: { gap: space[2], padding: space[6] },
  retry: { marginTop: space[2] },
});
