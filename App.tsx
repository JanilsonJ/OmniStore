import React, { useEffect } from 'react';
import { StatusBar, StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import { QueryClientProvider } from '@tanstack/react-query';
import { FeedbackHost, toast } from '@omnistore/ui';
import { queryClient } from './src/shared/utils/queryClient';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useAuthStore } from './src/host/store/useAuthStore';
import { AuthNavigator } from './src/host/navigation/AuthNavigator';
import { MainTabNavigator } from './src/host/navigation/MainTabNavigator';

function RootRouter() {
  const accessToken = useAuthStore((state) => state.accessToken);
  const hasHydrated = useAuthStore((state) => state.hasHydrated);

  // O toast fica fora da navegação: sem isto, sobreviveria à saída da conta.
  useEffect(() => {
    if (!accessToken) toast.clear();
  }, [accessToken]);

  if (!hasHydrated) return null;

  return (
    <NavigationContainer>
      {accessToken ? <MainTabNavigator /> : <AuthNavigator />}
    </NavigationContainer>
  );
}

export default function App() {
  return (
    // Só o host monta a raiz de gestos; os remotes já renderizam dentro dela.
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
        <StatusBar barStyle="dark-content" />
        <QueryClientProvider client={queryClient}>
          <RootRouter />
        </QueryClientProvider>
        {/* Depois da navegação, para o toast ficar por cima dela. */}
        <FeedbackHost />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
});
