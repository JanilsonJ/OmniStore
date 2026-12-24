import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { appBarHeader, useStackAnimation } from '@omnistore/ui';
import type { FidelidadeModuleProps } from '../../../shared/types/modules';
import { PointsStatementScreen } from '../screens/PointsStatementScreen';
import { CouponsScreen } from '../screens/CouponsScreen';

export type FidelidadeStackParamList = {
  Statement: undefined;
  Coupons: undefined;
};

const Stack = createNativeStackNavigator<FidelidadeStackParamList>();

export function FidelidadeNavigator({
  userId,
  onUseCoupon,
  showCoupons,
  onCouponsShown,
}: FidelidadeModuleProps) {
  const couponsAnimation = useStackAnimation('slide_from_right');

  return (
    <Stack.Navigator screenOptions={{ header: appBarHeader }}>
      <Stack.Screen name="Statement" options={{ title: 'Fidelidade' }}>
        {props => (
          <PointsStatementScreen
            {...props}
            userId={userId}
            onUseCoupon={onUseCoupon}
            showCoupons={showCoupons}
            onCouponsShown={onCouponsShown}
          />
        )}
      </Stack.Screen>
      <Stack.Screen
        name="Coupons"
        options={{ headerShown: false, animation: couponsAnimation }}
      >
        {props => (
          <CouponsScreen {...props} userId={userId} onUseCoupon={onUseCoupon} />
        )}
      </Stack.Screen>
    </Stack.Navigator>
  );
}
