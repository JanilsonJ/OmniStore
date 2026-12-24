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
import { useCouponHandoff } from './useCouponHandoff';
import { useStoreHandoff } from './useStoreHandoff';
import { useTabTransition } from './useTabTransition';

export type MainTabParamList = Record<TabName, undefined>;

const Tab = createBottomTabNavigator<MainTabParamList>();

export function MainTabNavigator() {
  const { user, accessToken } = useAuthStore();
  const [cartCount, setCartCount] = useState(0);
  const [lojaFocusMode, setLojaFocusMode] = useState(false);
  const transition = useTabTransition();
  const coupons = useCouponHandoff();
  const store = useStoreHandoff();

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
      <Tab.Screen name="Inicio">
        {({ navigation }) => (
          <HomeScreen
            cartCount={cartCount}
            onCartCountChange={setCartCount}
            onOpenStore={request => {
              store.sendRequest(request);
              navigation.navigate('Loja');
            }}
            onOpenCoupons={() => {
              coupons.requestCoupons();
              navigation.navigate('Fidelidade');
            }}
          />
        )}
      </Tab.Screen>

      <Tab.Screen
        name="Loja"
        // Um atalho que a Loja não abriu (remote fora do ar) não vale para depois.
        listeners={{ blur: store.onRequestReceived }}
      >
        {({ navigation }) => (
          <LojaModule
            userId={user.id}
            request={store.request}
            onRequestReceived={store.onRequestReceived}
            coupon={coupons.coupon}
            onCouponReceived={coupons.onCouponReceived}
            onOpenCoupons={() => {
              coupons.requestCoupons();
              navigation.navigate('Fidelidade');
            }}
            onCartCountChange={setCartCount}
            onFocusModeChange={setLojaFocusMode}
            onOpenHome={() => navigation.navigate('Inicio')}
          />
        )}
      </Tab.Screen>

      <Tab.Screen name="Fidelidade">
        {({ navigation }) => (
          <FidelidadeModule
            userId={user.id}
            showCoupons={coupons.showCoupons}
            onCouponsShown={coupons.onCouponsShown}
            onUseCoupon={coupon => {
              coupons.sendCoupon(coupon);
              navigation.navigate('Loja');
            }}
          />
        )}
      </Tab.Screen>

      <Tab.Screen name="Perfil" component={ProfileNavigator} />
    </Tab.Navigator>
  );
}
