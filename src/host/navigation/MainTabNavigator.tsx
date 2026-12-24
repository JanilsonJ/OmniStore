import React, { useState } from 'react';
import { StyleSheet, Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useAuthStore } from '../store/useAuthStore';
import { HomeScreen } from '../screens/HomeScreen';
import {
  FederationDemoScreen,
  FidelidadeModule,
  LojaModule,
} from 'host-domains';

export type MainTabParamList = {
  Inicio: undefined;
  Loja: undefined;
  Fidelidade: undefined;
  FederationDemo?: undefined;
};

const Tab = createBottomTabNavigator<MainTabParamList>();

const TAB_ICONS: Record<keyof MainTabParamList, string> = {
  Inicio: '🏠',
  Loja: '🛍️',
  Fidelidade: '🎁',
  FederationDemo: '🧪',
};

function TabIcon({ name, focused }: { name: string; focused: boolean }) {
  return (
    <Text style={focused ? styles.icon : [styles.icon, styles.iconInactive]}>
      {TAB_ICONS[name as keyof MainTabParamList]}
    </Text>
  );
}

function renderTabIcon(name: string) {
  return ({ focused }: { focused: boolean }) => (
    <TabIcon name={name} focused={focused} />
  );
}

export function MainTabNavigator() {
  const { user, accessToken } = useAuthStore();
  const [cartBadge, setCartBadge] = useState<number>(0);

  if (!user || !accessToken) {
    return null;
  }

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerTitleAlign: 'center',
        tabBarActiveTintColor: '#2563EB',
        tabBarInactiveTintColor: '#6B7280',
        tabBarIcon: renderTabIcon(route.name),
      })}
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
        {() => <LojaModule onCartCountChange={setCartBadge} />}
      </Tab.Screen>

      <Tab.Screen name="Fidelidade" options={{ title: 'Fidelidade' }}>
        {() => <FidelidadeModule userId={user.id} />}
      </Tab.Screen>

      {FederationDemoScreen ? (
        <Tab.Screen
          name="FederationDemo"
          component={FederationDemoScreen}
          options={{ title: 'MF2 Demo' }}
        />
      ) : null}
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  icon: { fontSize: 20 },
  iconInactive: { opacity: 0.5 },
});
