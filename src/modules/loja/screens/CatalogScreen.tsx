import React, { useRef, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useScrollToTop } from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  Screen,
  tabBarChrome,
  useReportTabBarScroll,
  useTabBarInset,
} from '@omnistore/ui';
import { ProductCard } from '../components/ProductCard';
import { LojaStackParamList } from '../navigation/LojaNavigator';
import { useProductsQuery } from '../hooks/useProductsQuery';
import { Product } from '../types/product';

type Props = NativeStackScreenProps<LojaStackParamList, 'Catalog'>;

export function CatalogScreen({ navigation }: Props) {
  const [search, setSearch] = useState('');
  const { data, isLoading, isError, refetch } = useProductsQuery(search);
  const tabBarInset = useTabBarInset();
  const reportScroll = useReportTabBarScroll();
  const list = useRef<FlatList<Product>>(null);
  // Tocar na aba ativa volta ao topo.
  useScrollToTop(list);

  const changeSearch = (value: string) => {
    // A lista é trocada e volta ao topo sem emitir rolagem.
    tabBarChrome.expand();
    setSearch(value);
  };

  const openProduct = (product: Product) =>
    navigation.navigate('ProductDetail', { product });

  return (
    <Screen bottom="none">
      <View style={styles.topBar}>
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar produtos..."
          value={search}
          onChangeText={changeSearch}
        />
      </View>

      {isLoading ? (
        <ActivityIndicator size="large" color="#2563EB" style={styles.center} />
      ) : isError ? (
        <View style={styles.center}>
          <Text style={styles.errorText}>Erro ao carregar produtos.</Text>
          <TouchableOpacity
            style={styles.retryButton}
            onPress={() => refetch()}
          >
            <Text style={styles.retryText}>Tentar novamente</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          ref={list}
          data={data?.products || []}
          keyExtractor={item => String(item.id)}
          renderItem={({ item }) => (
            <ProductCard product={item} onPress={openProduct} />
          )}
          contentContainerStyle={[
            styles.listContent,
            { paddingBottom: tabBarInset },
          ]}
          keyboardShouldPersistTaps="handled"
          onScroll={reportScroll}
          scrollEventThrottle={16}
          ListEmptyComponent={
            <Text style={styles.emptyText}>Nenhum produto encontrado.</Text>
          }
        />
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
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
