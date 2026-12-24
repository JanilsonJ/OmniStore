import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { appBarHeader, useStackAnimation } from '@omnistore/ui';
import { PointsStatementScreen } from '../screens/PointsStatementScreen';
import { CouponsScreen } from '../screens/CouponsScreen';

export type FidelidadeStackParamList = {
  Statement: { userId: number };
  Coupons: { availablePoints: number };
};

const Stack = createNativeStackNavigator<FidelidadeStackParamList>();

interface Props {
  userId: number;
}

export function FidelidadeNavigator({ userId }: Props) {
  const couponsAnimation = useStackAnimation('slide_from_right');

  return (
    <Stack.Navigator screenOptions={{ header: appBarHeader }}>
      <Stack.Screen
        name="Statement"
        component={PointsStatementScreen}
        initialParams={{ userId }}
        options={{ title: 'Fidelidade' }}
      />
      <Stack.Screen
        name="Coupons"
        component={CouponsScreen}
        options={{ title: 'Resgatar Cupons', animation: couponsAnimation }}
      />
    </Stack.Navigator>
  );
}
