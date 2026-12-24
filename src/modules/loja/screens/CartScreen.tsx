import React, { useEffect } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import Animated, {
  FadeIn,
  FadeOut,
  LayoutAnimationConfig,
  LinearTransition,
} from 'react-native-reanimated';
import { useIsFocused } from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  AppBar,
  Button,
  EmptyState,
  FixedFooter,
  motion,
  Screen,
  space,
  toast,
  useReducedMotion,
  useTheme,
} from '@omnistore/ui';
import { CartCouponRow } from '../components/CartCouponRow';
import { CartLine } from '../components/CartLine';
import { OrderSummary } from '../components/OrderSummary';
import { LojaStackParamList } from '../navigation/LojaNavigator';
import { orderTotals } from '../pricing/price';
import { selectCartCount, useCartStore } from '../store/useCartStore';

type Props = NativeStackScreenProps<LojaStackParamList, 'Cart'> & {
  /** Ação do host; sem ela, o "Trocar" do cupom não aparece. */
  onOpenCoupons?: () => void;
};

export function CartScreen({ navigation, onOpenCoupons }: Props) {
  const { colors } = useTheme();
  const {
    items,
    coupon,
    removeCoupon,
    updateQuantity,
    removeItem,
    restoreItem,
  } = useCartStore();
  const totals = orderTotals(items, coupon);
  const count = useCartStore(selectCartCount);
  const reduced = useReducedMotion();
  const focused = useIsFocused();

  // Um "foi para o carrinho" pendente não faz sentido dentro do carrinho.
  useEffect(() => toast.clear(), []);

  const remove = (productId: number) => {
    const removed = removeItem(productId);
    if (!removed) return;

    toast.show({
      message: `${removed.item.product.title} removido.`,
      action: { label: 'Desfazer', onPress: () => restoreItem(removed) },
    });
  };

  const units = count === 1 ? '1 item' : `${count} itens`;

  return (
    <View style={[styles.fill, { backgroundColor: colors.bg }]}>
      {/* Desenhado pela tela, e não pela pilha, por causa do subtítulo. */}
      <AppBar
        title="Carrinho"
        subtitle={count > 0 ? units : undefined}
        onBack={navigation.goBack}
        focusMode
      />
      <Screen bottom="system">
        {items.length === 0 ? (
          <ScrollView contentContainerStyle={styles.empty}>
            <EmptyState
              icon="cart"
              title="Seu carrinho está vazio"
              description="Os produtos que você adicionar aparecem aqui e ficam salvos no aparelho."
              action={{
                label: 'Explorar a Loja',
                onPress: navigation.popToTop,
              }}
            />
          </ScrollView>
        ) : (
          <>
            <ScrollView style={styles.fill} contentContainerStyle={styles.list}>
              {/* Só quem chega depois (o "Desfazer") anima a entrada. */}
              <LayoutAnimationConfig skipEntering skipExiting>
                {items.map(item => (
                  <Animated.View
                    key={item.product.id}
                    entering={
                      reduced ? undefined : FadeIn.duration(motion.base)
                    }
                    exiting={
                      reduced ? undefined : FadeOut.duration(motion.fast)
                    }
                    layout={
                      reduced
                        ? undefined
                        : LinearTransition.duration(motion.base)
                    }
                  >
                    <CartLine
                      item={item}
                      onIncrement={() => updateQuantity(item.product.id, 1)}
                      onDecrement={() =>
                        item.quantity === 1
                          ? remove(item.product.id)
                          : updateQuantity(item.product.id, -1)
                      }
                      onRemove={() => remove(item.product.id)}
                    />
                  </Animated.View>
                ))}
              </LayoutAnimationConfig>
              {totals.coupon && (
                <Animated.View
                  layout={
                    reduced ? undefined : LinearTransition.duration(motion.base)
                  }
                >
                  <CartCouponRow
                    {...totals.coupon}
                    onChange={onOpenCoupons}
                    onRemove={removeCoupon}
                  />
                </Animated.View>
              )}
            </ScrollView>

            <FixedFooter active={focused}>
              <OrderSummary {...totals} />
              <Button
                size="lg"
                label="Continuar"
                trailing="next"
                onPress={() => navigation.navigate('Review')}
              />
            </FixedFooter>
          </>
        )}
      </Screen>
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  empty: { flexGrow: 1, justifyContent: 'center' },
  list: { padding: space[4], gap: space[3] },
});
