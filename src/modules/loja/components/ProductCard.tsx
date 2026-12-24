import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { motion, pressScale, useReducedMotion } from '@omnistore/ui';
import { formatMoney } from '../../../shared/utils/money';
import { Product } from '../types/product';

type Props = {
  product: Product;
  onPress: (product: Product) => void;
};

/** Cartão do catálogo, que encolhe enquanto está pressionado. */
export function ProductCard({ product, onPress }: Props) {
  const scale = useSharedValue(1);
  const reduced = useReducedMotion();
  // Worklet escrito dentro do remote: é o que o estudo quer ver rodando.
  const scaleStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.get() }],
  }));

  const animateTo = (value: number) => {
    if (reduced) return;
    scale.set(withTiming(value, { duration: motion.press }));
  };

  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => onPress(product)}
      onPressIn={() => animateTo(pressScale)}
      // Também dispara quando a lista assume o toque para rolar.
      onPressOut={() => animateTo(1)}
    >
      <Animated.View style={[styles.card, scaleStyle]}>
        <Image source={{ uri: product.thumbnail }} style={styles.thumbnail} />
        <View style={styles.cardBody}>
          <Text style={styles.category}>{product.category}</Text>
          <Text style={styles.productTitle} numberOfLines={2}>
            {product.title}
          </Text>
          <Text style={styles.price}>{formatMoney(product.price)}</Text>
        </View>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  thumbnail: {
    width: 80,
    height: 80,
    borderRadius: 8,
    backgroundColor: '#F3F4F6',
  },
  cardBody: { flex: 1, marginLeft: 12, justifyContent: 'center' },
  category: {
    fontSize: 11,
    textTransform: 'uppercase',
    color: '#6B7280',
    fontWeight: '600',
  },
  productTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginVertical: 4,
  },
  price: { fontSize: 16, fontWeight: 'bold', color: '#059669' },
});
