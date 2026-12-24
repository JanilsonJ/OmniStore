import React, { memo, useRef } from 'react';
import { Pressable, StyleSheet, View, ViewInstance } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import {
  BORDER_WIDTH,
  describePrice,
  describeRating,
  IconButton,
  MIN_TOUCH_TARGET,
  motion,
  pressScale,
  PriceTag,
  radius,
  Rating,
  space,
  Text,
  useReducedMotion,
  useTheme,
} from '@omnistore/ui';
import { useSharedProductImage } from '../hooks/useSharedProductImage';
import { priceTagProps } from '../pricing/priceTagProps';
import { Product } from '../types/product';

/** Largura sobre altura da área da foto. */
export const IMAGE_ASPECT_RATIO = 1.15;

type Props = {
  product: Product;
  width: number;
  onPress: (product: Product) => void;
  /** `source` é o botão tocado, de onde a miniatura sai. */
  onAdd: (product: Product, source: ViewInstance | null) => void;
};

function ProductCardView({ product, width, onPress, onAdd }: Props) {
  const { colors } = useTheme();
  const scale = useSharedValue(1);
  const reduced = useReducedMotion();
  // Worklet escrito dentro do remote: é o que o estudo quer ver rodando.
  const scaleStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.get() }],
  }));
  const price = priceTagProps(product);
  const sharedImage = useSharedProductImage(product.id);
  const addButton = useRef<ViewInstance>(null);

  const animateTo = (value: number) => {
    if (reduced) return;
    scale.set(withTiming(value, { duration: motion.press }));
  };

  return (
    <Animated.View
      style={[
        styles.card,
        {
          width,
          backgroundColor: colors.surface,
          borderColor: colors.border,
        },
        scaleStyle,
      ]}
    >
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={[
          product.title,
          describeRating(product.rating),
          describePrice(price),
        ].join('. ')}
        onPress={() => onPress(product)}
        onPressIn={() => animateTo(pressScale)}
        // Também dispara quando a lista assume o toque para rolar.
        onPressOut={() => animateTo(1)}
        style={styles.press}
      >
        {/* O rótulo do botão já diz tudo: a nota e o preço não viram focos. */}
        <View
          style={styles.body}
          importantForAccessibility="no-hide-descendants"
        >
          <View style={[styles.imageArea, { backgroundColor: colors.muted }]}>
            <Animated.Image
              {...sharedImage}
              source={{ uri: product.thumbnail }}
              style={StyleSheet.absoluteFill}
              resizeMode="contain"
            />
          </View>
          <Text variant="label" numberOfLines={2}>
            {product.title}
          </Text>
          <Rating value={product.rating} />
          <View style={styles.price}>
            <PriceTag {...price} />
          </View>
        </View>
      </Pressable>
      {/* Irmão do cartão, e não filho, para o TalkBack alcançar os dois. */}
      <View ref={addButton} collapsable={false} style={styles.add}>
        <IconButton
          icon="plus"
          variant="filled"
          accessibilityLabel={`Adicionar ${product.title} ao carrinho`}
          onPress={() => onAdd(product, addButton.current)}
        />
      </View>
    </Animated.View>
  );
}

/**
 * Cartão do catálogo, que encolhe enquanto está pressionado. Memorizado: a
 * pilha renderiza o catálogo a cada tela aberta, no meio da transição.
 */
export const ProductCard = memo(ProductCardView);

const styles = StyleSheet.create({
  // Estica até a altura do cartão vizinho na mesma linha.
  card: { flexGrow: 1, borderWidth: BORDER_WIDTH, borderRadius: radius.xl },
  press: { flexGrow: 1 },
  body: { flexGrow: 1, padding: space[2], gap: space[1] },
  imageArea: {
    aspectRatio: IMAGE_ASPECT_RATIO,
    borderRadius: radius.md,
    overflow: 'hidden',
  },
  // Embaixo mesmo com o título numa linha só, e sem passar sob o botão.
  price: { marginTop: 'auto', marginRight: MIN_TOUCH_TARGET - space[2] },
  add: { position: 'absolute', right: 0, bottom: 0 },
});
