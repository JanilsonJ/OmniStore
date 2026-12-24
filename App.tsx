import React from 'react';
import { StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { QueryClientProvider } from '@tanstack/react-query';
import { FeedbackHost } from '@omnistore/ui';
import { queryClient } from './src/shared/utils/queryClient';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useAuthStore } from './src/host/store/useAuthStore';
import { AuthNavigator } from './src/host/navigation/AuthNavigator';
import { MainTabNavigator } from './src/host/navigation/MainTabNavigator';

function RootRouter() {
  const accessToken = useAuthStore((state) => state.accessToken);
  const hasHydrated = useAuthStore((state) => state.hasHydrated);

  if (!hasHydrated) return null;

  return (
    <NavigationContainer>
      {accessToken ? <MainTabNavigator /> : <AuthNavigator />}
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" />
      <QueryClientProvider client={queryClient}>
        <RootRouter />
      </QueryClientProvider>
      {/* Depois da navegação, para o toast ficar por cima dela. */}
      <FeedbackHost />
    </SafeAreaProvider>
  );
}
