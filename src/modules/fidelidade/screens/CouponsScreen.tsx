import React from 'react';
import {
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Screen, useTabBarInset } from '@omnistore/ui';
import { FidelidadeStackParamList } from '../navigation/FidelidadeNavigator';
import { useCouponsQuery } from '../hooks/useLoyaltyQuery';
import { useLoyaltyStore } from '../store/useLoyaltyStore';
import { Coupon } from '../types/loyalty';

type Props = NativeStackScreenProps<FidelidadeStackParamList, 'Coupons'>;

export function CouponsScreen({ route, navigation }: Props) {
  const { availablePoints } = route.params;
  const { data: coupons = [] } = useCouponsQuery();
  const { redeemedCoupons, redeemCoupon } = useLoyaltyStore();
  const tabBarInset = useTabBarInset();

  const handleRedeem = (coupon: Coupon) => {
    if (availablePoints < coupon.pointsCost) {
      Alert.alert(
        'Saldo Insuficiente',
        `Você precisa de ${coupon.pointsCost} pontos para resgatar este cupom.`,
      );
      return;
    }

    redeemCoupon(coupon);
    Alert.alert(
      'Cupom Resgatado!',
      `Use o código ${coupon.code} na sua próxima compra.`,
      [{ text: 'OK', onPress: () => navigation.goBack() }],
    );
  };

  const renderCoupon = ({ item }: { item: Coupon }) => {
    const isRedeemed = redeemedCoupons.some(c => c.id === item.id);

    return (
      <View style={styles.card}>
        <View style={styles.info}>
          <Text style={styles.code}>{item.code}</Text>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.description}>{item.description}</Text>
        </View>

        <TouchableOpacity
          style={[
            styles.button,
            isRedeemed && styles.buttonRedeemed,
            !isRedeemed &&
              availablePoints < item.pointsCost &&
              styles.buttonDisabled,
          ]}
          disabled={isRedeemed}
          onPress={() => handleRedeem(item)}
        >
          <Text style={styles.buttonText}>
            {isRedeemed ? 'Resgatado' : `${item.pointsCost} pts`}
          </Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <Screen bottom="none">
      <View style={styles.container}>
        <Text style={styles.headerInfo}>
          Seu saldo atual: {availablePoints} pts
        </Text>
        <FlatList
          data={coupons}
          keyExtractor={item => item.id}
          renderItem={renderCoupon}
          contentContainerStyle={[styles.list, { paddingBottom: tabBarInset }]}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 16, paddingTop: 16 },
  headerInfo: {
    fontSize: 15,
    fontWeight: '600',
    color: '#92400E',
    marginBottom: 14,
  },
  list: { gap: 12 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  info: { flex: 1, marginRight: 12 },
  code: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#D97706',
    marginBottom: 4,
  },
  title: { fontSize: 16, fontWeight: 'bold', color: '#111827' },
  description: { fontSize: 13, color: '#6B7280', marginTop: 4 },
  button: {
    backgroundColor: '#D97706',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 8,
  },
  buttonRedeemed: { backgroundColor: '#059669' },
  buttonDisabled: { backgroundColor: '#9CA3AF' },
  buttonText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 13 },
});
