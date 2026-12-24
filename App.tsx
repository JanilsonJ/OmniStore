import React, { useEffect } from 'react';
import { Appearance, StatusBar, StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import {
  DarkTheme,
  DefaultTheme,
  NavigationContainer,
} from '@react-navigation/native';
import { QueryClientProvider } from '@tanstack/react-query';
import { FeedbackHost, motionPreference, toast, useTheme } from '@omnistore/ui';
import { queryClient } from './src/shared/utils/queryClient';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useAuthStore } from './src/host/store/useAuthStore';
import {
  ThemePreference,
  usePreferencesStore,
} from './src/host/store/usePreferencesStore';
import { AuthNavigator } from './src/host/navigation/AuthNavigator';
import { MainTabNavigator } from './src/host/navigation/MainTabNavigator';

const COLOR_SCHEMES = {
  system: 'auto',
  light: 'light',
  dark: 'dark',
} as const satisfies Record<ThemePreference, string>;

// O omni-ui não conhece a store do host; é por aqui que os remotes recebem as
// preferências: o tema pelo React Native compartilhado e o movimento pelo
// próprio pacote. Fora de um efeito para valer já na primeira renderização.
const initial = usePreferencesStore.getState();
Appearance.setColorScheme(COLOR_SCHEMES[initial.theme]);
motionPreference.setAppMotionEnabled(initial.animations);

usePreferencesStore.subscribe(({ theme, animations }, previous) => {
  if (theme !== previous.theme) {
    Appearance.setColorScheme(COLOR_SCHEMES[theme]);
  }
  motionPreference.setAppMotionEnabled(animations);
});

function RootRouter() {
  const accessToken = useAuthStore(state => state.accessToken);
  const hasHydrated = useAuthStore(state => state.hasHydrated);
  const { colors, isDark } = useTheme();

  // O toast fica fora da navegação: sem isto, sobreviveria à saída da conta.
  useEffect(() => {
    if (!accessToken) toast.clear();
  }, [accessToken]);

  if (!hasHydrated) return null;

  // O fundo aparece durante as transições e precisa ser o das telas.
  const baseTheme = isDark ? DarkTheme : DefaultTheme;
  const navigationTheme = {
    ...baseTheme,
    colors: {
      ...baseTheme.colors,
      primary: colors.primary,
      background: colors.bg,
      card: colors.surface,
      text: colors.text,
      border: colors.border,
      notification: colors.danger,
    },
  };

  return (
    <NavigationContainer theme={navigationTheme}>
      {accessToken ? <MainTabNavigator /> : <AuthNavigator />}
    </NavigationContainer>
  );
}

/** Ícones da barra de status legíveis sobre o fundo do tema. */
function ThemedStatusBar() {
  const { isDark } = useTheme();

  return <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />;
}

export default function App() {
  return (
    // Só o host monta a raiz de gestos; os remotes já renderizam dentro dela.
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
        <ThemedStatusBar />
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
