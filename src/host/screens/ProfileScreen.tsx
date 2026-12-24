import React from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  contentMaxWidth,
  MEDIUM_WIDTH,
  Screen,
  SegmentedControl,
  space,
  Text,
} from '@omnistore/ui';
import { FederationDiagnostics } from 'host-domains';
import { SignOutCard } from '../components/SignOutCard';
import { UserHeader } from '../components/UserHeader';
import type { ProfileStackParamList } from '../navigation/ProfileNavigator';
import { useAuthStore } from '../store/useAuthStore';
import { usePreferencesStore } from '../store/usePreferencesStore';

type Props = NativeStackScreenProps<ProfileStackParamList, 'ProfileHome'>;

export function ProfileScreen({ navigation }: Props) {
  const { user, signOut } = useAuthStore();
  const {
    theme,
    tabBarStyle,
    tabBarScroll,
    animations,
    setTheme,
    setTabBarStyle,
    setTabBarScroll,
    setAnimations,
  } = usePreferencesStore();
  const wide = useWindowDimensions().width >= MEDIUM_WIDTH;

  return (
    <Screen scroll>
      <View style={styles.content}>
        {user && <UserHeader user={user} />}

        <SegmentedControl
          label="Aparência"
          options={[
            { value: 'system', label: 'Sistema' },
            { value: 'light', label: 'Claro' },
            { value: 'dark', label: 'Escuro' },
          ]}
          value={theme}
          onChange={setTheme}
        />
        {wide && (
          <Text variant="caption" color="textMuted">
            Em telas largas a navegação é um trilho lateral. As duas opções da
            barra valem nas telas estreitas.
          </Text>
        )}
        <SegmentedControl
          label="Estilo da barra"
          options={[
            { value: 'sliding', label: 'Deslizante' },
            { value: 'expanding', label: 'Expansível' },
          ]}
          value={tabBarStyle}
          onChange={setTabBarStyle}
        />
        <SegmentedControl
          label="Barra ao rolar"
          options={[
            { value: 'fixed', label: 'Fixa' },
            { value: 'shrink', label: 'Encolher' },
          ]}
          value={tabBarScroll}
          onChange={setTabBarScroll}
        />
        <SegmentedControl
          label="Animações"
          options={[
            { value: 'on', label: 'Ligadas' },
            { value: 'off', label: 'Desligadas' },
          ]}
          value={animations ? 'on' : 'off'}
          onChange={value => setAnimations(value === 'on')}
        />

        {FederationDiagnostics ? (
          <FederationDiagnostics
            onOpenDemo={() => navigation.navigate('FederationDemo')}
          />
        ) : null}

        <SignOutCard onSignOut={signOut} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    width: '100%',
    maxWidth: contentMaxWidth,
    alignSelf: 'center',
    padding: space[4],
    gap: space[6],
  },
});
