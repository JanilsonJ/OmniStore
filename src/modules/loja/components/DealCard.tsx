import React from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import {
  BORDER_WIDTH,
  describePrice,
  PriceTag,
  radius,
  space,
  stateOpacity,
  Text,
  useTheme,
} from '@omnistore/ui';
import { priceTagProps } from '../pricing/priceTagProps';
import type { Product } from '../types/product';
import { IMAGE_ASPECT_RATIO } from './ProductCard';

export const DEAL_CARD_WIDTH = space[12] * 3;

type Props = { product: Product; onPress: () => void };

/** Cartão pequeno da fileira de ofertas: abre o produto, sem comprar direto. */
export function DealCard({ product, onPress }: Props) {
  const { colors } = useTheme();
  const price = priceTagProps(product);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${product.title}. ${describePrice(price)}`}
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: colors.surface, borderColor: colors.border },
        pressed && styles.pressed,
      ]}
    >
      {/* O rótulo do botão já diz tudo: o preço não vira outro foco. */}
      <View style={styles.body} importantForAccessibility="no-hide-descendants">
        <View style={[styles.imageArea, { backgroundColor: colors.muted }]}>
          <Image
            source={{ uri: product.thumbnail }}
            style={StyleSheet.absoluteFill}
            resizeMode="contain"
          />
        </View>
        <Text variant="label" numberOfLines={1}>
          {product.title}
        </Text>
        <PriceTag {...price} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: DEAL_CARD_WIDTH,
    borderWidth: BORDER_WIDTH,
    borderRadius: radius.xl,
  },
  body: { padding: space[2], gap: space[1] },
  imageArea: {
    aspectRatio: IMAGE_ASPECT_RATIO,
    borderRadius: radius.md,
    overflow: 'hidden',
  },
  pressed: { opacity: stateOpacity.pressed },
});
