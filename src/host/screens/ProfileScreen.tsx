import React from 'react';
import { StyleSheet, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Button, Screen, SegmentedControl, space, Text } from '@omnistore/ui';
import { FederationDemoScreen } from 'host-domains';
import type { ProfileStackParamList } from '../navigation/ProfileNavigator';
import { useAuthStore } from '../store/useAuthStore';
import { usePreferencesStore } from '../store/usePreferencesStore';

type Props = NativeStackScreenProps<ProfileStackParamList, 'ProfileHome'>;

export function ProfileScreen({ navigation }: Props) {
  const { user, signOut } = useAuthStore();
  const {
    tabBarStyle,
    tabBarScroll,
    animations,
    setTabBarStyle,
    setTabBarScroll,
    setAnimations,
  } = usePreferencesStore();

  return (
    <Screen scroll>
      <View style={styles.content}>
        <View>
          <Text variant="title3">
            {user?.firstName} {user?.lastName}
          </Text>
          <Text color="textMuted">@{user?.username}</Text>
        </View>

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
          label="Barra ao rolar o catálogo"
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

        {FederationDemoScreen ? (
          <Button
            label="Abrir demonstração MF2"
            variant="secondary"
            onPress={() => navigation.navigate('FederationDemo')}
          />
        ) : null}
        <Button label="Sair" variant="outline" onPress={signOut} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { padding: space[4], gap: space[6] },
});
