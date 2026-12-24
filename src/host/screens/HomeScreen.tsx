import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { AppBar, Screen } from '@omnistore/ui';
import { useAuthStore } from '../store/useAuthStore';

export function HomeScreen() {
  const user = useAuthStore(state => state.user);

  return (
    <>
      <AppBar title="Início" />
      <Screen scroll>
        <View style={styles.card}>
          {user?.image && (
            <Image source={{ uri: user.image }} style={styles.avatar} />
          )}
          <Text style={styles.greeting}>
            Olá, {user?.firstName} {user?.lastName}
          </Text>
          <Text style={styles.email}>{user?.email}</Text>
          <Text style={styles.tokenLabel}>
            Sessão persistida no MMKV (ID: {user?.id})
          </Text>
        </View>
      </Screen>
    </>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    padding: 24,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    margin: 24,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 16,
    backgroundColor: '#E5E7EB',
  },
  greeting: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#111827',
  },
  email: {
    fontSize: 15,
    color: '#6B7280',
    marginTop: 4,
    marginBottom: 16,
  },
  tokenLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#059669',
    marginBottom: 4,
  },
});
