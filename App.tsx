import React, { useEffect } from 'react';
import { Appearance, StatusBar, StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { QueryClientProvider } from '@tanstack/react-query';
import { FeedbackHost, motionPreference, toast, useTheme } from '@omnistore/ui';
import { queryClient } from './src/shared/utils/queryClient';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useAuthStore } from './src/host/store/useAuthStore';
import { usePreferencesStore } from './src/host/store/usePreferencesStore';
import { AuthNavigator } from './src/host/navigation/AuthNavigator';
import { MainTabNavigator } from './src/host/navigation/MainTabNavigator';

// As telas ainda não redesenhadas têm cores claras fixas; seguir o tema escuro
// só na moldura as deixaria inconsistentes. A escolha de tema chega na Fase 3.
Appearance.setColorScheme('light');

// O omni-ui não conhece a store do host; é por aqui que os remotes recebem a
// preferência. Fora de um efeito para valer já na primeira montagem da barra.
motionPreference.setAppMotionEnabled(usePreferencesStore.getState().animations);
usePreferencesStore.subscribe(({ animations }) =>
  motionPreference.setAppMotionEnabled(animations),
);

function RootRouter() {
  const accessToken = useAuthStore(state => state.accessToken);
  const hasHydrated = useAuthStore(state => state.hasHydrated);
  const { colors } = useTheme();

  // O toast fica fora da navegação: sem isto, sobreviveria à saída da conta.
  useEffect(() => {
    if (!accessToken) toast.clear();
  }, [accessToken]);

  if (!hasHydrated) return null;

  // O fundo aparece durante as transições e precisa ser o das telas.
  const navigationTheme = {
    ...DefaultTheme,
    colors: { ...DefaultTheme.colors, background: colors.bg },
  };

  return (
    <NavigationContainer theme={navigationTheme}>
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
