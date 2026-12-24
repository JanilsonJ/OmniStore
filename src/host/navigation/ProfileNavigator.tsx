import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { appBarHeader, useStackAnimation } from '@omnistore/ui';
import { FederationDemoScreen } from 'host-domains';
import { ProfileScreen } from '../screens/ProfileScreen';

export type ProfileStackParamList = {
  ProfileHome: undefined;
  FederationDemo: undefined;
};

const Stack = createNativeStackNavigator<ProfileStackParamList>();

export function ProfileNavigator() {
  const animation = useStackAnimation('slide_from_right');

  return (
    <Stack.Navigator screenOptions={{ header: appBarHeader, animation }}>
      <Stack.Screen
        name="ProfileHome"
        component={ProfileScreen}
        options={{ title: 'Perfil' }}
      />
      {FederationDemoScreen ? (
        <Stack.Screen
          name="FederationDemo"
          component={FederationDemoScreen}
          options={{ title: 'MF2 Demo' }}
        />
      ) : null}
    </Stack.Navigator>
  );
}
