import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  Card,
  IconButton,
  ListItem,
  PriceTag,
  Rating,
  Screen,
  space,
  Text,
  useTheme,
} from '@omnistore/ui';
import { formatMoney } from '../../../shared/utils/money';
import { categoryLabel } from '../catalog/categories';
import {
  returnPolicyLabel,
  shippingLabel,
  warrantyLabel,
} from '../catalog/shippingTerms';
import { AddToCartFooter } from '../components/AddToCartFooter';
import { CartButton } from '../components/CartButton';
import { ProductHero } from '../components/ProductHero';
import { ProductPlaceholder } from '../components/ProductPlaceholder';
import { useAddToCart } from '../hooks/useAddToCart';
import { useProductQuery } from '../hooks/useProductQuery';
import { LojaStackParamList } from '../navigation/LojaNavigator';
import { savings } from '../pricing/price';
import { priceTagProps } from '../pricing/priceTagProps';
import type { Product } from '../types/product';

type Props = NativeStackScreenProps<LojaStackParamList, 'ProductDetail'>;

export function ProductDetailScreen({ route, navigation }: Props) {
  const { params } = route;
  const query = useProductQuery(
    'productId' in params ? params.productId : undefined,
  );
  const product = 'product' in params ? params.product : query.data;

  if (!product) {
    return (
      <ProductPlaceholder
        failed={query.isError}
        onRetry={() => query.refetch()}
        onBack={navigation.goBack}
      />
    );
  }

  return (
    <ProductPage
      product={product}
      sharedImage={'product' in params}
      navigation={navigation}
    />
  );
}

type PageProps = Pick<Props, 'navigation'> & {
  product: Product;
  sharedImage: boolean;
};

function ProductPage({ product, sharedImage, navigation }: PageProps) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const openCart = () => navigation.navigate('Cart');
  const addToCart = useAddToCart(openCart);
  const saved = savings(product.price, product.discountPercentage);
  const { shippingInformation, warrantyInformation, returnPolicy } = product;

  return (
    <Screen bottom="system">
      <View style={styles.body}>
        <ScrollView>
          <ProductHero product={product} shared={sharedImage} />

          <View style={styles.content}>
            <View style={styles.heading}>
              <Text variant="label" color="primary">
                {product.brand ?? categoryLabel(product.category)}
              </Text>
              <Rating value={product.rating} count={product.reviews?.length} />
            </View>
            <Text variant="title2" accessibilityRole="header">
              {product.title}
            </Text>
            <PriceTag {...priceTagProps(product)} size="lg" />
            {saved > 0 && (
              <Text variant="caption" color="success">
                Você economiza {formatMoney(saved)}
              </Text>
            )}

            {(shippingInformation || warrantyInformation) && (
              <Card>
                {shippingInformation && (
                  <ListItem
                    icon="truck"
                    title={shippingLabel(shippingInformation)}
                    subtitle="Prazo informado pela DummyJSON"
                  />
                )}
                {warrantyInformation && (
                  <ListItem
                    icon="shield"
                    title={warrantyLabel(warrantyInformation)}
                    subtitle={returnPolicy && returnPolicyLabel(returnPolicy)}
                  />
                )}
              </Card>
            )}

            <Text variant="label" accessibilityRole="header">
              Descrição
            </Text>
            <Text color="textMuted">{product.description}</Text>
          </View>
        </ScrollView>

        {/* Ao rolar, o texto passa por baixo da barra de status sem brigar. */}
        <View
          pointerEvents="none"
          style={[
            styles.statusBar,
            { height: insets.top, backgroundColor: colors.muted },
          ]}
        />
        <View
          pointerEvents="box-none"
          style={[styles.actions, { top: insets.top + space[1] }]}
        >
          <IconButton
            icon="back"
            variant="floating"
            accessibilityLabel="Voltar"
            onPress={navigation.goBack}
          />
          <CartButton variant="floating" onPress={openCart} />
        </View>
      </View>

      <AddToCartFooter onAdd={source => addToCart(product, source)} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  body: { flex: 1 },
  content: { padding: space[4], gap: space[3] },
  heading: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: space[2],
  },
  statusBar: { position: 'absolute', top: 0, left: 0, right: 0 },
  actions: {
    position: 'absolute',
    left: space[2],
    right: space[2],
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});
