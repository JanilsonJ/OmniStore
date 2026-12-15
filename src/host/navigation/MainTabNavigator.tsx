import React, { useState } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useAuthStore } from '../store/useAuthStore';
import { HomeScreen } from '../screens/HomeScreen';
import { LojaModule } from '../../modules/loja';
import { FidelidadeModule } from '../../modules/fidelidade';

export type MainTabParamList = {
  Inicio: undefined;
  Loja: undefined;
  Fidelidade: undefined;
};

const Tab = createBottomTabNavigator<MainTabParamList>();

export function MainTabNavigator() {
  const { user, accessToken } = useAuthStore();
  const [cartBadge, setCartBadge] = useState<number>(0);

  if (!user || !accessToken) {
    return null;
  }

  return (
    <Tab.Navigator
      screenOptions={{
        headerTitleAlign: 'center',
        tabBarActiveTintColor: '#2563EB',
        tabBarInactiveTintColor: '#6B7280',
      }}
    >
      <Tab.Screen
        name="Inicio"
        component={HomeScreen}
        options={{ title: 'OmniStore (Host)' }}
      />

      <Tab.Screen
        name="Loja"
        options={{
          title: 'Loja',
          tabBarBadge: cartBadge > 0 ? cartBadge : undefined,
        }}
      >
        {() => (
          <LojaModule
            userId={user.id}
            accessToken={accessToken}
          onCartCountChange={(count) => setCartBadge((current) => current + count)}
          />
        )}
      </Tab.Screen>

      <Tab.Screen name="Fidelidade" options={{ title: 'Fidelidade' }}>
        {() => (
          <FidelidadeModule userId={user.id} accessToken={accessToken} />
        )}
      </Tab.Screen>
    </Tab.Navigator>
  );
}
