import React, { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StyleSheet,
  View,
} from 'react-native';
import Animated from 'react-native-reanimated';
import { useScrollToTop } from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  Button,
  Screen,
  space,
  stateOpacity,
  tabBarChrome,
  toast,
  useReportTabBarScroll,
  useTabBarInset,
  useTheme,
} from '@omnistore/ui';
import type { StoreRequest } from '../../../shared/types/modules';
import { CatalogHeader } from '../components/CatalogHeader';
import { CatalogPlaceholder } from '../components/CatalogPlaceholder';
import { FilterSheet } from '../components/FilterSheet';
import { ProductCard } from '../components/ProductCard';
import { useAddToCart } from '../hooks/useAddToCart';
import { useFirstLoadCascade } from '../hooks/useFirstLoadCascade';
import { GRID_GAP, GRID_MARGIN, useGridColumns } from '../hooks/useGridColumns';
import { useProductsQuery } from '../hooks/useProductsQuery';
import { useStoreRequestInbox } from '../hooks/useStoreRequestInbox';
import { LojaStackParamList } from '../navigation/LojaNavigator';
import { useCatalogStore } from '../store/useCatalogStore';
import { Product } from '../types/product';

type Props = NativeStackScreenProps<LojaStackParamList, 'Catalog'> & {
  request?: StoreRequest;
  onRequestReceived?: () => void;
};

export function CatalogScreen({
  navigation,
  request,
  onRequestReceived,
}: Props) {
  useStoreRequestInbox(navigation, request, onRequestReceived);
  const { colors } = useTheme();
  const { search, category, sort, clearFilters } = useCatalogStore();
  const query = useProductsQuery({ search, category, sort });
  const products = query.data?.pages.flatMap(page => page.products) ?? [];
  const { columns, itemWidth } = useGridColumns();
  const entering = useFirstLoadCascade(products.length > 0);
  const addToCart = useAddToCart(() => navigation.navigate('Cart'));
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const tabBarInset = useTabBarInset();
  const reportScroll = useReportTabBarScroll();
  const list = useRef<FlatList<Product>>(null);
  // Tocar na aba ativa volta ao topo.
  useScrollToTop(list);

  // Outra lista, ou um atalho do host, começa do topo; e sem rolagem a barra
  // ficaria encolhida.
  useEffect(() => {
    list.current?.scrollToOffset({ offset: 0, animated: false });
    tabBarChrome.expand();
  }, [search, category, sort, request]);

  const refresh = async () => {
    setRefreshing(true);
    const result = await query.refetch();
    setRefreshing(false);
    // Com a lista antiga na tela, o erro não teria onde aparecer.
    if (result.isError && result.data) {
      toast.show({ message: 'Não deu para atualizar os produtos.' });
    }
  };

  const loadMore = () => {
    // Depois de uma falha, só o botão do rodapé tenta de novo.
    // As páginas da lista anterior não continuam: espere a primeira da nova.
    if (
      query.hasNextPage &&
      !query.isFetching &&
      !query.isFetchNextPageError &&
      !query.isPlaceholderData
    ) {
      query.fetchNextPage();
    }
  };

  const openProduct = (product: Product) =>
    navigation.navigate('ProductDetail', { product });

  const footer =
    query.isFetchingNextPage || query.isFetchNextPageError ? (
      <View style={styles.footer}>
        {query.isFetchingNextPage ? (
          <ActivityIndicator
            color={colors.primary}
            accessibilityLabel="Carregando mais produtos"
          />
        ) : (
          <Button
            variant="ghost"
            label="Tentar carregar mais"
            onPress={() => query.fetchNextPage()}
          />
        )}
      </View>
    ) : undefined;

  return (
    <Screen bottom="none">
      <FlatList
        ref={list}
        style={query.isPlaceholderData && styles.stale}
        // O FlatList não troca o número de colunas sem remontar.
        key={columns}
        numColumns={columns}
        data={products}
        keyExtractor={product => String(product.id)}
        renderItem={({ item, index }) => (
          // A entrada fica por fora: o cartão já anima o próprio `transform`.
          <Animated.View entering={entering(index)}>
            <ProductCard
              product={item}
              width={itemWidth}
              onPress={openProduct}
              onAdd={addToCart}
            />
          </Animated.View>
        )}
        columnWrapperStyle={columns > 1 ? styles.row : undefined}
        contentContainerStyle={[styles.content, { paddingBottom: tabBarInset }]}
        ListHeaderComponent={
          <CatalogHeader
            total={query.data?.pages[0]?.total}
            onOpenSearch={() => navigation.navigate('Search')}
            onOpenFilters={() => setFiltersOpen(true)}
          />
        }
        ListEmptyComponent={
          <CatalogPlaceholder
            status={query.status}
            columns={columns}
            itemWidth={itemWidth}
            onRetry={() => query.refetch()}
            onClearFilters={
              search || category || sort !== 'relevance'
                ? clearFilters
                : undefined
            }
          />
        }
        ListFooterComponent={footer}
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={refresh}
            colors={[colors.primary]}
            progressBackgroundColor={colors.surface}
          />
        }
        onScroll={reportScroll}
        scrollEventThrottle={16}
      />
      <FilterSheet
        visible={filtersOpen}
        onClose={() => setFiltersOpen(false)}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: GRID_MARGIN, gap: GRID_GAP },
  row: { gap: GRID_GAP },
  footer: { paddingVertical: space[2] },
  stale: { opacity: stateOpacity.disabled },
});
