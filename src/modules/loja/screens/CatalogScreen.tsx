import React, { useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Icon, space } from '@omnistore/ui';
import { ProductCard } from '../components/ProductCard';
import { LojaStackParamList } from '../navigation/LojaNavigator';
import { useProductsQuery } from '../hooks/useProductsQuery';
import { useCartStore } from '../store/useCartStore';
import { Product } from '../types/product';

type Props = NativeStackScreenProps<LojaStackParamList, 'Catalog'>;

export function CatalogScreen({ navigation }: Props) {
  const [search, setSearch] = useState('');
  const { data, isLoading, isError, refetch } = useProductsQuery(search);
  const totalItems = useCartStore((state) =>
    state.items.reduce((acc, item) => acc + item.quantity, 0),
  );

  const openProduct = (product: Product) =>
    navigation.navigate('ProductDetail', { product });

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar produtos..."
          value={search}
          onChangeText={setSearch}
        />
        <TouchableOpacity
          style={styles.cartButton}
          onPress={() => navigation.navigate('Cart')}
        >
          {/* onHero é o único branco igual nos dois temas, e o botão é fixo. */}
          <Icon name="cart" color="onHero" size="sm" />
          <Text style={styles.cartButtonText}>Carrinho ({totalItems})</Text>
        </TouchableOpacity>
      </View>

      {isLoading ? (
        <ActivityIndicator size="large" color="#2563EB" style={styles.center} />
      ) : isError ? (
        <View style={styles.center}>
          <Text style={styles.errorText}>Erro ao carregar produtos.</Text>
          <TouchableOpacity style={styles.retryButton} onPress={() => refetch()}>
            <Text style={styles.retryText}>Tentar novamente</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={data?.products || []}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => (
            <ProductCard product={item} onPress={openProduct} />
          )}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <Text style={styles.emptyText}>Nenhum produto encontrado.</Text>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  topBar: {
    flexDirection: 'row',
    padding: 12,
    gap: 8,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  searchInput: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 44,
    color: '#111827',
  },
  cartButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[2],
    backgroundColor: '#2563EB',
    borderRadius: 8,
    paddingHorizontal: 14,
    justifyContent: 'center',
  },
  cartButtonText: { color: '#FFFFFF', fontWeight: '600', fontSize: 14 },
  listContent: { padding: 12, gap: 12 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  errorText: { color: '#DC2626', marginBottom: 12 },
  retryButton: {
    backgroundColor: '#2563EB',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
  },
  retryText: { color: '#FFFFFF', fontWeight: '600' },
  emptyText: { textAlign: 'center', color: '#6B7280', marginTop: 32 },
});
