import React from 'react';
import { StyleSheet, View } from 'react-native';
import { space, Text } from '@omnistore/ui';

export default function RemoteDemo() {
  return (
    <View style={styles.container}>
      {/* Pelo pacote compartilhado, o texto acompanha o tema do host. */}
      <Text variant="title3">Componente vindo do remote MF2</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { paddingVertical: space[4] },
});
