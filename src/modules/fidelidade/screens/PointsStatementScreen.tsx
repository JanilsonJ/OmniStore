import React, { ComponentRef, useEffect, useRef, useState } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { useIsFocused, useScrollToTop } from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  Card,
  EmptyState,
  ErrorState,
  ListItem,
  Screen,
  SegmentedControl,
  space,
  useDelayedFlag,
  useTabBarInset,
} from '@omnistore/ui';
import type { CartCoupon } from '../../../shared/types/coupon';
import { CouponTicket } from '../components/CouponTicket';
import { LoyaltySkeleton } from '../components/LoyaltySkeleton';
import { PointsCard } from '../components/PointsCard';
import { StatementList } from '../components/StatementList';
import { useLoyaltyBalance } from '../hooks/useLoyaltyBalance';
import { useCouponsQuery } from '../hooks/useLoyaltyQuery';
import { FidelidadeStackParamList } from '../navigation/FidelidadeNavigator';
import { toCartCoupon } from '../rules/cartCoupon';
import { balanceMessage } from '../rules/points';

type Props = NativeStackScreenProps<FidelidadeStackParamList, 'Statement'> & {
  userId: number;
  onUseCoupon?: (coupon: CartCoupon) => void;
  showCoupons?: boolean;
  onCouponsShown?: () => void;
};

type Section = 'statement' | 'mine';

export function PointsStatementScreen({
  navigation,
  userId,
  onUseCoupon,
  showCoupons,
  onCouponsShown,
}: Props) {
  const { query, earned, spent, available, redeemedIds } =
    useLoyaltyBalance(userId);
  const coupons = useCouponsQuery().data ?? [];
  const mine = coupons.filter(coupon => redeemedIds.includes(coupon.id));
  const [section, setSection] = useState<Section>('statement');
  const showSkeleton = useDelayedFlag(query.isPending);
  const focused = useIsFocused();
  const tabBarInset = useTabBarInset();
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  // Tocar na aba ativa volta ao topo.
  useScrollToTop(scroll);

  // O host pediu os cupons ("Trocar", no carrinho da Loja).
  useEffect(() => {
    if (!showCoupons) return;

    // Adiado: no remote recém-carregado, o navegador ainda grava o estado
    // inicial depois deste efeito e desfaria a navegação.
    const timer = setTimeout(() => {
      navigation.navigate('Coupons');
      onCouponsShown?.();
    }, 0);
    return () => clearTimeout(timer);
  }, [showCoupons, onCouponsShown, navigation]);

  const openCoupons = () => navigation.navigate('Coupons');

  const renderBalance = () => {
    if (query.data) {
      return (
        <PointsCard
          available={available}
          earned={earned}
          spent={spent}
          message={balanceMessage(available, coupons, redeemedIds)}
          active={focused}
          onOpenCoupons={openCoupons}
        />
      );
    }
    if (query.isError) {
      return (
        <ErrorState
          title="Não deu para carregar seus pontos"
          description="Confira a conexão com a internet."
          onRetry={() => query.refetch()}
        />
      );
    }
    return showSkeleton ? (
      <LoyaltySkeleton label="Carregando o saldo" heights={[space[12] * 4]} />
    ) : null;
  };

  const renderStatement = () => {
    if (!query.data) return null;

    return (
      <>
        {query.data.carts.length === 0 ? (
          <EmptyState
            icon="bag"
            title="Nenhuma compra ainda"
            description="Os pontos aparecem quando a conta tem compras na DummyJSON."
          />
        ) : (
          <StatementList carts={query.data.carts} />
        )}
        <Card>
          <ListItem
            icon="info"
            title="Como você ganha pontos"
            subtitle="Cada R$ 1,00 gasto vale 10 pontos. O histórico vem das compras de demonstração da DummyJSON; pedidos feitos neste app não entram."
          />
        </Card>
      </>
    );
  };

  // Os cupons resgatados são do aparelho: aparecem mesmo sem rede.
  const renderMine = () =>
    mine.length === 0 ? (
      <EmptyState
        icon="ticket"
        title="Nenhum cupom resgatado"
        description="Troque seus pontos por um cupom e ele fica guardado aqui."
        action={{ label: 'Ver cupons', onPress: openCoupons }}
      />
    ) : (
      mine.map(coupon => (
        <CouponTicket
          key={coupon.id}
          coupon={coupon}
          redeemed
          onUse={onUseCoupon && (() => onUseCoupon(toCartCoupon(coupon)))}
        />
      ))
    );

  return (
    <Screen bottom="none">
      <ScrollView
        ref={scroll}
        contentContainerStyle={[styles.content, { paddingBottom: tabBarInset }]}
      >
        {renderBalance()}
        <SegmentedControl
          label="O que mostrar"
          labelHidden
          options={[
            { value: 'statement', label: 'Extrato' },
            { value: 'mine', label: 'Meus cupons' },
          ]}
          value={section}
          onChange={setSection}
        />
        {section === 'statement' ? renderStatement() : renderMine()}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: space[4], paddingTop: space[2], gap: space[3] },
});
