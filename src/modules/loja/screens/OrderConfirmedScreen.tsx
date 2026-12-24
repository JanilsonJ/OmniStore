import React, { useCallback } from 'react';
import { BackHandler, StyleSheet, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Button, Screen, space, Text, useReducedMotion } from '@omnistore/ui';
import { Confetti } from '../components/Confetti';
import { SuccessCheck } from '../components/SuccessCheck';
import { LojaStackParamList } from '../navigation/LojaNavigator';

type Props = NativeStackScreenProps<LojaStackParamList, 'OrderConfirmed'> & {
  /** Ação do host; sem ela, o atalho para o início não aparece. */
  onOpenHome?: () => void;
};

export function OrderConfirmedScreen({ navigation, onOpenHome }: Props) {
  const reduced = useReducedMotion();

  // O Voltar do Android leva ao catálogo, e não ao carrinho já vazio.
  useFocusEffect(
    useCallback(() => {
      const subscription = BackHandler.addEventListener(
        'hardwareBackPress',
        () => {
          navigation.popToTop();
          return true;
        },
      );
      return () => subscription.remove();
    }, [navigation]),
  );

  const openHome = () => {
    // A pilha da Loja volta ao catálogo antes de o host trocar de aba.
    navigation.popToTop();
    onOpenHome?.();
  };

  return (
    <Screen scroll safeTop bottom="system">
      <View style={styles.content}>
        <View>
          <SuccessCheck />
          {!reduced && <Confetti />}
        </View>
        <Text variant="title2" align="center" accessibilityRole="header">
          Pedido confirmado
        </Text>
        <Text color="textMuted" align="center">
          Este é um pedido de demonstração: nada foi cobrado nem será enviado.
        </Text>
        <Button
          label="Voltar à Loja"
          onPress={navigation.popToTop}
          style={styles.action}
        />
        {onOpenHome && (
          <Button variant="ghost" label="Ir para o início" onPress={openHome} />
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: space[3],
    padding: space[6],
  },
  action: { marginTop: space[2] },
});
