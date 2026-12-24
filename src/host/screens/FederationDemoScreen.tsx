import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Screen, space, Text } from '@omnistore/ui';
import { createRemoteComponent } from '../federation/createRemoteComponent';
import { loadRemoteModule } from '../federation/loadRemoteModule';

const RemoteDemo = createRemoteComponent('Demonstração', async () => {
  const remote = await loadRemoteModule<
    typeof import('omnistore_demo_remote/Demo')
  >('omnistore_demo_remote/Demo');
  return remote.default;
});

export function FederationDemoScreen() {
  return (
    <Screen>
      <View style={styles.container}>
        <Text>
          Esta tela está no host. O próximo componente vem do build remoto.
        </Text>
        <RemoteDemo />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: space[6],
    gap: space[4],
  },
});
