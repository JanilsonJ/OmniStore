import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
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
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Statement"
        component={PointsStatementScreen}
        initialParams={{ userId }}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Coupons"
        component={CouponsScreen}
        options={{ title: 'Resgatar Cupons' }}
      />
    </Stack.Navigator>
  );
}
