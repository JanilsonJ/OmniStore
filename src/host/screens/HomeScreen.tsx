import React, { ComponentRef, useRef } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useScrollToTop } from '@react-navigation/native';
import {
  motion,
  Screen,
  SearchEntry,
  space,
  useReducedMotion,
  useReportTabBarScroll,
  useTabBarInset,
} from '@omnistore/ui';
import { HomeShelf, PointsSummary } from 'host-domains';
import type { StoreRequest } from '../../shared/types/modules';
import { HomeHeader } from '../components/HomeHeader';
import { useAuthStore } from '../store/useAuthStore';

type Props = {
  cartCount: number;
  onCartCountChange: (count: number) => void;
  onOpenStore: (request: StoreRequest) => void;
  onOpenCoupons: () => void;
};

/**
 * O host desenha a saudação e a busca; saldo e ofertas são blocos dos domínios,
 * e cada um pode carregar ou falhar sem afetar o resto da tela.
 */
export function HomeScreen({
  cartCount,
  onCartCountChange,
  onOpenStore,
  onOpenCoupons,
}: Props) {
  const user = useAuthStore(state => state.user);
  const tabBarInset = useTabBarInset();
  const reportScroll = useReportTabBarScroll();
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  // Tocar na aba ativa volta ao topo.
  useScrollToTop(scroll);
  const reduced = useReducedMotion();
  // Depois do acesso, o Início entra em cascata.
  const entering = (index: number) =>
    reduced
      ? undefined
      : FadeInDown.delay(index * motion.stagger).duration(motion.screen);

  if (!user) return null;

  return (
    <Screen safeTop bottom="none">
      <ScrollView
        ref={scroll}
        contentContainerStyle={[styles.content, { paddingBottom: tabBarInset }]}
        onScroll={reportScroll}
        scrollEventThrottle={16}
      >
        <Animated.View entering={entering(0)} style={styles.top}>
          <HomeHeader
            user={user}
            cartCount={cartCount}
            onOpenCart={() => onOpenStore({ screen: 'cart' })}
          />
          <SearchEntry
            placeholder="Buscar na Loja"
            onPress={() => onOpenStore({ screen: 'search' })}
          />
        </Animated.View>
        <Animated.View entering={entering(1)}>
          <PointsSummary userId={user.id} onOpenCoupons={onOpenCoupons} />
        </Animated.View>
        <Animated.View entering={entering(2)}>
          <HomeShelf
            onOpen={onOpenStore}
            onCartCountChange={onCartCountChange}
          />
        </Animated.View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: space[2], gap: space[4] },
  top: { paddingHorizontal: space[4], gap: space[3] },
});
