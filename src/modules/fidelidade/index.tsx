import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { FidelidadeModuleProps } from '../../shared/types/modules';

export function FidelidadeModule({ userId }: FidelidadeModuleProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.badge}>MÓDULO FIDELIDADE (Futuro Remote 9002)</Text>
      <Text style={styles.title}>Pontos & Cashback</Text>
      <Text style={styles.info}>Sessão recebida via props — User ID: {userId}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#F8F9FA',
  },
  badge: {
    backgroundColor: '#FEF3C7',
    color: '#92400E',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 8,
  },
  info: {
    fontSize: 15,
    color: '#4B5563',
  },
});

