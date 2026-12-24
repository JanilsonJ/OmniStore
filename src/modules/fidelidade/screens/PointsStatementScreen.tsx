import React, { useRef } from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useScrollToTop } from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Screen, useTabBarInset } from '@omnistore/ui';
import { formatMoney } from '../../../shared/utils/money';
import { FidelidadeStackParamList } from '../navigation/FidelidadeNavigator';
import { useUserPointsQuery } from '../hooks/useLoyaltyQuery';
import { useLoyaltyStore } from '../store/useLoyaltyStore';
import { UserCartHistory } from '../types/loyalty';

type Props = NativeStackScreenProps<FidelidadeStackParamList, 'Statement'>;

export function PointsStatementScreen({ route, navigation }: Props) {
  const { userId } = route.params;
  const { data, isLoading, isError, refetch } = useUserPointsQuery(userId);
  const list = useRef<FlatList<UserCartHistory>>(null);
  // Tocar na aba ativa volta ao topo.
  useScrollToTop(list);
  const spentPoints = useLoyaltyStore(state => state.spentPoints);
  const tabBarInset = useTabBarInset();

  const availablePoints = Math.max(0, (data?.earnedPoints || 0) - spentPoints);

  const renderHistoryItem = ({ item }: { item: UserCartHistory }) => {
    const points = Math.round(item.discountedTotal * 10);
    return (
      <View style={styles.historyCard}>
        <View>
          <Text style={styles.orderTitle}>Pedido #{item.id}</Text>
          <Text style={styles.orderSub}>
            {item.totalQuantity} itens • {formatMoney(item.discountedTotal)}
          </Text>
        </View>
        <Text style={styles.pointsEarned}>+{points} pts</Text>
      </View>
    );
  };

  if (isLoading) {
    return (
      <ActivityIndicator size="large" color="#D97706" style={styles.center} />
    );
  }

  if (isError) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>Erro ao carregar extrato.</Text>
        <TouchableOpacity style={styles.retryButton} onPress={() => refetch()}>
          <Text style={styles.retryText}>Tentar novamente</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // O saldo rola junto com o histórico: fixo, em paisagem ele empurraria a
  // lista inteira para trás da barra de abas.
  const header = (
    <>
      <View style={styles.balanceCard}>
        <Text style={styles.balanceLabel}>Saldo Disponível</Text>
        <Text style={styles.balanceValue}>{availablePoints} pts</Text>
        <Text style={styles.balanceHint}>
          Total acumulado: {data?.earnedPoints || 0} pts • Resgatados:{' '}
          {spentPoints} pts
        </Text>

        <TouchableOpacity
          style={styles.couponsButton}
          onPress={() => navigation.navigate('Coupons', { availablePoints })}
        >
          <Text style={styles.couponsButtonText}>Trocar Pontos por Cupons</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>Histórico de Pontuação</Text>
    </>
  );

  return (
    <Screen bottom="none">
      <FlatList
        ref={list}
        data={data?.carts || []}
        keyExtractor={item => String(item.id)}
        renderItem={renderHistoryItem}
        ListHeaderComponent={header}
        contentContainerStyle={[styles.content, { paddingBottom: tabBarInset }]}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            Nenhuma compra registrada para gerar pontos.
          </Text>
        }
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { padding: 16 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  balanceCard: {
    backgroundColor: '#FFFBEB',
    borderWidth: 1,
    borderColor: '#FCD34D',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    marginBottom: 20,
  },
  balanceLabel: { fontSize: 14, color: '#92400E', fontWeight: '600' },
  balanceValue: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#B45309',
    marginVertical: 6,
  },
  balanceHint: { fontSize: 12, color: '#78350F', marginBottom: 16 },
  couponsButton: {
    backgroundColor: '#D97706',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    width: '100%',
    alignItems: 'center',
  },
  couponsButtonText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 15 },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 10,
  },
  historyCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    marginBottom: 10,
  },
  orderTitle: { fontSize: 15, fontWeight: '600', color: '#111827' },
  orderSub: { fontSize: 13, color: '#6B7280', marginTop: 2 },
  pointsEarned: { fontSize: 15, fontWeight: 'bold', color: '#059669' },
  errorText: { color: '#DC2626', marginBottom: 12 },
  retryButton: {
    backgroundColor: '#D97706',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
  },
  retryText: { color: '#FFFFFF', fontWeight: '600' },
  emptyText: { textAlign: 'center', color: '#6B7280', marginTop: 24 },
});
