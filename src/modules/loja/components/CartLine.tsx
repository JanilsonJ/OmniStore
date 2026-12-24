import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import {
  BORDER_WIDTH,
  describePrice,
  PriceTag,
  QuantityStepper,
  radius,
  space,
  Text,
  useTheme,
} from '@omnistore/ui';
import { priceTagProps } from '../pricing/priceTagProps';
import type { CartItem } from '../types/product';
import { SwipeToRemove } from './SwipeToRemove';

type Props = {
  item: CartItem;
  onIncrement: () => void;
  onDecrement: () => void;
  onRemove: () => void;
};

/** Item do carrinho: foto, preço da linha e quantidade. */
export function CartLine({ item, onIncrement, onDecrement, onRemove }: Props) {
  const { colors } = useTheme();
  const { product, quantity } = item;
  const price = priceTagProps(product, quantity);

  return (
    <SwipeToRemove onRemove={onRemove}>
      <View
        style={[
          styles.card,
          { backgroundColor: colors.surface, borderColor: colors.border },
        ]}
      >
        <View style={[styles.imageArea, { backgroundColor: colors.muted }]}>
          <Image
            source={{ uri: product.thumbnail }}
            style={StyleSheet.absoluteFill}
            resizeMode="contain"
          />
        </View>
        <View style={styles.info}>
          {/* O TalkBack não arrasta: a remoção também é uma ação daqui. */}
          <View
            accessible
            accessibilityLabel={`${product.title}. ${describePrice(price)}`}
            accessibilityActions={[
              { name: 'remove', label: 'Remover do carrinho' },
            ]}
            onAccessibilityAction={event => {
              if (event.nativeEvent.actionName === 'remove') onRemove();
            }}
            style={styles.text}
          >
            <Text variant="label" numberOfLines={2}>
              {product.title}
            </Text>
            <PriceTag {...price} inline />
          </View>
          <QuantityStepper
            quantity={quantity}
            accessibilityLabel={product.title}
            onIncrement={onIncrement}
            onDecrement={onDecrement}
          />
        </View>
      </View>
    </SwipeToRemove>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    gap: space[3],
    padding: space[2],
    borderWidth: BORDER_WIDTH,
    borderRadius: radius.xl,
  },
  imageArea: {
    width: space[12] + space[6],
    height: space[12] + space[6],
    borderRadius: radius.md,
    overflow: 'hidden',
  },
  info: { flex: 1, gap: space[2] },
  text: { gap: space[1] },
});
