import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { LojaModuleProps } from '../../shared/types/modules';

export function LojaModule({ userId, onCartCountChange }: LojaModuleProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.badge}>MÓDULO LOJA (Futuro Remote 9001)</Text>
      <Text style={styles.title}>Vitrine OmniStore</Text>
      <Text style={styles.info}>Sessão recebida via props — User ID: {userId}</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => onCartCountChange?.(1)}
      >
        <Text style={styles.buttonText}>Simular +1 item no carrinho (Callback Host)</Text>
      </TouchableOpacity>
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
    backgroundColor: '#DBEAFE',
    color: '#1E40AF',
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
    marginBottom: 24,
  },
  button: {
    backgroundColor: '#2563EB',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 8,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
});
