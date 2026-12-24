import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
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
    <View style={styles.container}>
      <Text style={styles.description}>
        Esta tela está no host. O próximo componente vem do build remoto.
      </Text>
      <RemoteDemo />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24 },
  description: { marginBottom: 16 },
});
