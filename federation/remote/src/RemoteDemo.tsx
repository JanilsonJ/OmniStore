import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function RemoteDemo() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Componente vindo do remote MF2
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24 },
  title: { fontSize: 20, fontWeight: '600' },
});
