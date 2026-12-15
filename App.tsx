import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useAuthStore } from './src/host/store/useAuthStore';
import { AuthNavigator } from './src/host/navigation/AuthNavigator';
import { HomeScreen } from './src/host/screens/HomeScreen';

const queryClient = new QueryClient();

function RootRouter() {
  const accessToken = useAuthStore((state) => state.accessToken);
  const hasHydrated = useAuthStore((state) => state.hasHydrated);

  if (!hasHydrated) return null;

  return (
    <NavigationContainer>
      {accessToken ? (
        <HomeScreen />
      ) : (
        <AuthNavigator />
      )}
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <QueryClientProvider client={queryClient}>
        <RootRouter />
      </QueryClientProvider>
    </SafeAreaProvider>
  );
}
