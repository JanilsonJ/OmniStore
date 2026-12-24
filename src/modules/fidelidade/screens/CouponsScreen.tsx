import React, { ComponentRef, useRef, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useScrollToTop } from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  AppBar,
  ErrorState,
  Screen,
  space,
  toast,
  useDelayedFlag,
  useTabBarInset,
  useTheme,
} from '@omnistore/ui';
import type { CartCoupon } from '../../../shared/types/coupon';
import { BalancePill } from '../components/BalancePill';
import { CouponTicket } from '../components/CouponTicket';
import { LoyaltySkeleton } from '../components/LoyaltySkeleton';
import { RedeemRequest, RedeemSheet } from '../components/RedeemSheet';
import { useLoyaltyBalance } from '../hooks/useLoyaltyBalance';
import { useCouponsQuery } from '../hooks/useLoyaltyQuery';
import { FidelidadeStackParamList } from '../navigation/FidelidadeNavigator';
import { toCartCoupon } from '../rules/cartCoupon';
import { useLoyaltyStore } from '../store/useLoyaltyStore';

type Props = NativeStackScreenProps<FidelidadeStackParamList, 'Coupons'> & {
  userId: number;
  onUseCoupon?: (coupon: CartCoupon) => void;
};

export function CouponsScreen({ navigation, userId, onUseCoupon }: Props) {
  const { colors } = useTheme();
  const { query, earned, available, redeemedIds } = useLoyaltyBalance(userId);
  const coupons = useCouponsQuery();
  const redeemCoupon = useLoyaltyStore(state => state.redeemCoupon);
  const [request, setRequest] = useState<RedeemRequest>();
  const [stampedId, setStampedId] = useState<string>();
  const loading = query.isPending || coupons.isPending;
  const showSkeleton = useDelayedFlag(loading);
  const tabBarInset = useTabBarInset();
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  useScrollToTop(scroll);

  const close = () =>
    setRequest(current => current && { ...current, open: false });

  const confirm = () => {
    if (!request) return;

    close();
    if (redeemCoupon(userId, request.coupon, earned)) {
      setStampedId(request.coupon.id);
      toast.show({ message: 'Cupom resgatado.' });
    }
  };

  const renderCoupons = () => {
    // Sem o saldo não dá para saber o que pode ser resgatado.
    if (!query.data || !coupons.data) {
      if (query.isError || coupons.isError) {
        return (
          <ErrorState
            title="Não deu para carregar os cupons"
            description="Confira a conexão com a internet."
            onRetry={() => {
              query.refetch();
              coupons.refetch();
            }}
          />
        );
      }
      return showSkeleton ? (
        <LoyaltySkeleton
          label="Carregando os cupons"
          heights={[space[12] * 3, space[12] * 3, space[12] * 3]}
        />
      ) : null;
    }

    return coupons.data.map(coupon => (
      <CouponTicket
        key={coupon.id}
        coupon={coupon}
        redeemed={redeemedIds.includes(coupon.id)}
        missing={Math.max(0, coupon.pointsCost - available)}
        stamped={stampedId === coupon.id}
        onRedeem={() => setRequest({ coupon, balance: available, open: true })}
        onUse={onUseCoupon && (() => onUseCoupon(toCartCoupon(coupon)))}
      />
    ));
  };

  return (
    <View style={[styles.fill, { backgroundColor: colors.bg }]}>
      {/* Desenhado pela tela, e não pela pilha, para o saldo acompanhar. */}
      <AppBar
        title="Cupons"
        onBack={navigation.goBack}
        trailing={query.data && <BalancePill points={available} />}
      />
      <Screen bottom="none">
        <ScrollView
          ref={scroll}
          contentContainerStyle={[
            styles.content,
            { paddingBottom: tabBarInset },
          ]}
        >
          {renderCoupons()}
        </ScrollView>
      </Screen>
      {request && (
        <RedeemSheet {...request} onClose={close} onConfirm={confirm} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  content: { paddingHorizontal: space[4], paddingTop: space[2], gap: space[3] },
});
