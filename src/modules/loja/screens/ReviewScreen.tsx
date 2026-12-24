import React, { ReactNode, useEffect, useState } from 'react';
import { Image, ScrollView, StyleSheet, View } from 'react-native';
import { StackActions, useIsFocused } from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  Button,
  Card,
  FixedFooter,
  ListItem,
  radius,
  Screen,
  space,
  Text,
  toast,
  useTheme,
} from '@omnistore/ui';
import { formatMoney } from '../../../shared/utils/money';
import { OrderSummary } from '../components/OrderSummary';
import { LojaStackParamList } from '../navigation/LojaNavigator';
import { orderTotals } from '../pricing/price';
import { useCartStore } from '../store/useCartStore';

type Props = NativeStackScreenProps<LojaStackParamList, 'Review'>;

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={styles.section}>
      <Text variant="caption" color="textMuted" accessibilityRole="header">
        {title}
      </Text>
      <Card>{children}</Card>
    </View>
  );
}

export function ReviewScreen({ navigation }: Props) {
  const { colors } = useTheme();
  const focused = useIsFocused();
  const clearCart = useCartStore(state => state.clearCart);
  // Foto do pedido: esvaziar o carrinho não muda a tela que está saindo.
  const [items] = useState(() => useCartStore.getState().items);
  const totals = orderTotals(items);

  // Um "Desfazer" pendente mudaria o carrinho por baixo da revisão.
  useEffect(() => toast.clear(), []);

  const confirm = () => {
    // `replace`: voltar da confirmação não pode cair na revisão.
    navigation.dispatch(StackActions.replace('OrderConfirmed'));
    clearCart();
  };

  return (
    <Screen bottom="system">
      <ScrollView contentContainerStyle={styles.content}>
        <Section title="Entrega">
          <ListItem
            icon="truck"
            title="Endereço de demonstração"
            subtitle="Envio simulado"
          />
        </Section>
        <Section title="Pagamento">
          <ListItem
            icon="lock"
            title="Pagamento simulado"
            subtitle="Nenhum valor é cobrado"
          />
        </Section>
        <Section title="Itens">
          <ScrollView horizontal contentContainerStyle={styles.items}>
            {items.map(({ product, quantity }) => (
              <View
                key={product.id}
                accessible
                accessibilityLabel={`${quantity} de ${product.title}`}
                style={styles.item}
              >
                <View
                  style={[styles.thumbnail, { backgroundColor: colors.muted }]}
                >
                  <Image
                    source={{ uri: product.thumbnail }}
                    style={StyleSheet.absoluteFill}
                    resizeMode="contain"
                  />
                </View>
                {quantity > 1 && (
                  <Text variant="caption" color="textMuted">
                    ×{quantity}
                  </Text>
                )}
              </View>
            ))}
          </ScrollView>
        </Section>
        <Section title="Resumo">
          <View style={styles.summary}>
            <OrderSummary {...totals} />
          </View>
        </Section>
      </ScrollView>

      <FixedFooter active={focused}>
        <Button
          size="lg"
          label={`Confirmar pedido · ${formatMoney(totals.total)}`}
          onPress={confirm}
        />
      </FixedFooter>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { padding: space[4], gap: space[4] },
  section: { gap: space[1] },
  items: { padding: space[3], gap: space[3] },
  item: { alignItems: 'center', gap: space[1] },
  thumbnail: {
    width: space[12] + space[2],
    height: space[12] + space[2],
    borderRadius: radius.md,
  },
  summary: { padding: space[3] },
});
