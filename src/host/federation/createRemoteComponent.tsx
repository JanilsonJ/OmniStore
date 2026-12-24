import React, { Suspense, lazy, useState } from 'react';
import type { ComponentType } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { RemoteErrorBoundary } from './RemoteErrorBoundary';

type RemoteLoader<Props> = () => Promise<ComponentType<Props> | undefined>;

/**
 * Cria um componente que carrega um módulo remoto, com espera e falha isoladas:
 * se o remote cair, o restante do app continua funcionando.
 */
export function createRemoteComponent<Props extends object>(
  label: string,
  load: RemoteLoader<Props>,
) {
  const createLazy = () =>
    lazy(async () => {
      const RemoteModule = await load();
      // O contrato é só de tipos: um remote publicado pode não ter o export.
      if (!RemoteModule) throw new Error('export ausente no remote');
      return { default: RemoteModule };
    }) as ComponentType<Props>;

  return function RemoteComponent(props: Props) {
    const [{ attempt, Remote }, setRemote] = useState(() => ({
      attempt: 0,
      Remote: createLazy(),
    }));

    // React.lazy guarda a promessa rejeitada; tentar de novo exige outro lazy.
    const retry = () =>
      setRemote((current) => ({
        attempt: current.attempt + 1,
        Remote: createLazy(),
      }));

    return (
      <RemoteErrorBoundary key={attempt} label={label} onRetry={retry}>
        <Suspense
          fallback={
            <View style={styles.loading}>
              <ActivityIndicator size="large" color="#2563EB" />
            </View>
          }
        >
          <Remote {...props} />
        </Suspense>
      </RemoteErrorBoundary>
    );
  };
}

const styles = StyleSheet.create({
  loading: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});
