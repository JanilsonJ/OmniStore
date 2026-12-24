import React from 'react';
import { StyleSheet, View } from 'react-native';
import { getInstance } from '@module-federation/runtime';
import { useIsFocused } from '@react-navigation/native';
import { Card, Icon, ListItem, space, Text } from '@omnistore/ui';
import { getRemoteStatus, RemoteStatus } from '../federation/loadRemoteModule';

const STATUS_LABEL: Record<RemoteStatus, string> = {
  loaded: 'carregado',
  failed: 'falhou',
};

/**
 * Remotes registrados neste host, direto do runtime do Module Federation, e o
 * que já foi carregado. Ferramenta de estudo: só existe em desenvolvimento.
 */
export function FederationDiagnostics({
  onOpenDemo,
}: {
  onOpenDemo: () => void;
}) {
  // Os remotes carregam em outras abas; voltar a esta atualiza a lista.
  useIsFocused();
  const remotes = getInstance()?.options.remotes ?? [];

  return (
    <View style={styles.section}>
      <Text variant="label" color="textMuted">
        Diagnóstico de federação (só em desenvolvimento)
      </Text>
      <Card>
        {remotes.map(remote => {
          const status = getRemoteStatus(remote.name);
          const port =
            'entry' in remote ? /:(\d+)\//.exec(remote.entry)?.[1] : undefined;

          return (
            <ListItem
              key={remote.name}
              icon="layers"
              title={remote.name}
              subtitle={port && `porta ${port}`}
              trailing={
                <Text
                  variant="caption"
                  color={
                    status === 'loaded'
                      ? 'success'
                      : status === 'failed'
                      ? 'danger'
                      : 'textMuted'
                  }
                >
                  {status ? STATUS_LABEL[status] : 'não solicitado'}
                </Text>
              }
            />
          );
        })}
        <ListItem
          icon="plug"
          title="Abrir demonstração MF2"
          trailing={<Icon name="next" color="textMuted" size="sm" />}
          onPress={onOpenDemo}
        />
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  section: { gap: space[2] },
});
