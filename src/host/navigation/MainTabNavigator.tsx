import React, { useState } from 'react';
import {
  BottomTabBarProps,
  createBottomTabNavigator,
} from '@react-navigation/bottom-tabs';
import { useAuthStore } from '../store/useAuthStore';
import { HomeScreen } from '../screens/HomeScreen';
import { FidelidadeModule, LojaModule } from 'host-domains';
import { ProfileNavigator } from './ProfileNavigator';
import { FloatingTabBar } from './tabBar/FloatingTabBar';
import type { TabName } from './tabBar/tabs';
import { useTabTransition } from './useTabTransition';

export type MainTabParamList = Record<TabName, undefined>;

const Tab = createBottomTabNavigator<MainTabParamList>();

export function MainTabNavigator() {
  const { user, accessToken } = useAuthStore();
  const [cartCount, setCartCount] = useState(0);
  const [lojaFocusMode, setLojaFocusMode] = useState(false);
  const transition = useTabTransition();

  if (!user || !accessToken) {
    return null;
  }

  const renderTabBar = (props: BottomTabBarProps) => (
    <FloatingTabBar
      {...props}
      cartCount={cartCount}
      focusMode={
        lojaFocusMode && props.state.routes[props.state.index].name === 'Loja'
      }
    />
  );

  return (
    // Sem header aqui: cada domínio desenha o seu AppBar, e não há dois títulos.
    <Tab.Navigator
      tabBar={renderTabBar}
      screenOptions={{ headerShown: false, ...transition }}
    >
      <Tab.Screen name="Inicio" component={HomeScreen} />

      <Tab.Screen name="Loja">
        {({ navigation }) => (
          <LojaModule
            onCartCountChange={setCartCount}
            onFocusModeChange={setLojaFocusMode}
            onOpenHome={() => navigation.navigate('Inicio')}
          />
        )}
      </Tab.Screen>

      <Tab.Screen name="Fidelidade">
        {() => <FidelidadeModule userId={user.id} />}
      </Tab.Screen>

      <Tab.Screen name="Perfil" component={ProfileNavigator} />
    </Tab.Navigator>
  );
}
