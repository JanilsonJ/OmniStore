import React from 'react';
import {
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useCartStore } from '../store/useCartStore';
import { CartItem } from '../types/product';

export function CartScreen() {
  const { items, updateQuantity, clearCart } = useCartStore();

  const total = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );

  const handleCheckout = () => {
    Alert.alert(
      'Pedido Realizado!',
      `Compra de R$ ${total.toFixed(2)} confirmada com sucesso.`,
      [{ text: 'OK', onPress: clearCart }],
    );
  };

  const renderItem = ({ item }: { item: CartItem }) => (
    <View style={styles.itemCard}>
      <View style={styles.itemInfo}>
        <Text style={styles.itemTitle} numberOfLines={1}>
          {item.product.title}
        </Text>
        <Text style={styles.itemPrice}>
          R$ {(item.product.price * item.quantity).toFixed(2)}
        </Text>
      </View>

      <View style={styles.controls}>
        <TouchableOpacity
          style={styles.qtyButton}
          onPress={() => updateQuantity(item.product.id, -1)}
        >
          <Text style={styles.qtyText}>-</Text>
        </TouchableOpacity>
        <Text style={styles.qtyValue}>{item.quantity}</Text>
        <TouchableOpacity
          style={styles.qtyButton}
          onPress={() => updateQuantity(item.product.id, 1)}
        >
          <Text style={styles.qtyText}>+</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={items}
        keyExtractor={(item) => String(item.product.id)}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Seu carrinho está vazio.</Text>
        }
      />

      {items.length > 0 && (
        <View style={styles.footer}>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total:</Text>
            <Text style={styles.totalValue}>R$ {total.toFixed(2)}</Text>
          </View>
          <TouchableOpacity style={styles.checkoutButton} onPress={handleCheckout}>
            <Text style={styles.checkoutText}>Finalizar Compra</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  list: { padding: 16, gap: 12 },
  itemCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  itemInfo: { flex: 1, marginRight: 12 },
  itemTitle: { fontSize: 15, fontWeight: '600', color: '#111827' },
  itemPrice: { fontSize: 14, color: '#059669', fontWeight: 'bold', marginTop: 4 },
  controls: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  qtyButton: {
    width: 30,
    height: 30,
    borderRadius: 6,
    backgroundColor: '#E5E7EB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyText: { fontSize: 16, fontWeight: 'bold', color: '#111827' },
  qtyValue: { fontSize: 15, fontWeight: '600', color: '#111827' },
  emptyText: { textAlign: 'center', color: '#6B7280', marginTop: 40 },
  footer: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  totalLabel: { fontSize: 18, color: '#4B5563', fontWeight: '500' },
  totalValue: { fontSize: 20, color: '#111827', fontWeight: 'bold' },
  checkoutButton: {
    backgroundColor: '#059669',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
  },
  checkoutText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
});
