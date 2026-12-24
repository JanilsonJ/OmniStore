import React, { Component } from 'react';
import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { Button, space, Text, useTheme } from '@omnistore/ui';

interface Props {
  label: string;
  onRetry: () => void;
  children: ReactNode;
}

interface State {
  error: Error | null;
}

export class RemoteErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error) {
    console.warn(`[Federation] ${this.props.label}: ${error.message}`);
  }

  render() {
    if (!this.state.error) return this.props.children;

    return (
      <RemoteUnavailable
        label={this.props.label}
        onRetry={this.props.onRetry}
      />
    );
  }
}

// Componente à parte porque uma classe não usa o hook do tema.
function RemoteUnavailable({
  label,
  onRetry,
}: Pick<Props, 'label' | 'onRetry'>) {
  const { colors } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.bg }]}>
      <Text variant="title3" align="center">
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

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: space[2],
    padding: space[6],
  },
  retry: { marginTop: space[2] },
});
