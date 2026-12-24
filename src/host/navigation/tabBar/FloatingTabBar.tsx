import React, { useEffect, useLayoutEffect } from 'react';
import { StyleSheet, View, useWindowDimensions } from 'react-native';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import Animated, {
  Easing,
  FadeInDown,
  ReduceMotion,
  useAnimatedStyle,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import {
  BORDER_WIDTH,
  easing,
  elevation,
  floatingTabBar,
  motion,
  radius,
  space,
  spring,
  tabBarChrome,
  useReducedMotion,
  useTabBarCompact,
  useTheme,
} from '@omnistore/ui';
import { usePreferencesStore } from '../../store/usePreferencesStore';
import { BarBackdrop } from './BarBackdrop';
import { barWidth, contentWidth } from './tabBarLayout';
import { TabBarTrack } from './TabBarTrack';
import type { TabName } from './tabs';
import { useKeyboardVisible } from './useKeyboardVisible';

const SLIDE = {
  duration: motion.base,
  easing: Easing.bezier(...easing.standard),
};
const REDUCED_FADE = {
  duration: motion.reducedFade,
  reduceMotion: ReduceMotion.Never,
};
const ENTER = FadeInDown.duration(motion.screen);

type Props = BottomTabBarProps & {
  cartCount: number;
  /** A aba atual está numa tela de foco, como produto ou carrinho. */
  focusMode: boolean;
};

/** Barra de abas flutuante. Pertence ao host; os remotes só veem o inset. */
export function FloatingTabBar({
  state,
  navigation,
  insets,
  cartCount,
  focusMode,
}: Props) {
  const { colors } = useTheme();
  const reduced = useReducedMotion();
  const window = useWindowDimensions();
  const keyboardVisible = useKeyboardVisible();
  const scrolledDown = useTabBarCompact();
  const style = usePreferencesStore(s => s.tabBarStyle);
  const scroll = usePreferencesStore(s => s.tabBarScroll);
  const names = state.routes.map(route => route.name as TabName);

  // Só o Início e o catálogo informam rolagem; a trava aqui evita que as outras
  // abas herdem o estado deles.
  const compact =
    scroll === 'shrink' &&
    scrolledDown &&
    (names[state.index] === 'Inicio' || names[state.index] === 'Loja');
  const width = barWidth(window.width - insets.left - insets.right, compact);
  const height = compact ? floatingTabBar.compactHeight : floatingTabBar.height;
  const bottom = Math.max(
    insets.bottom + floatingTabBar.bottomGap,
    floatingTabBar.minBottom,
  );
  const hidden = focusMode || keyboardVisible;
  const travel = bottom + floatingTabBar.height;
  // Não muda ao encolher nem ao esconder: a lista atrás de uma tela de foco
  // continua montada e perderia a posição de rolagem.
  const inset = bottom + floatingTabBar.height + floatingTabBar.contentGap;

  useLayoutEffect(() => tabBarChrome.setInset(inset), [inset]);
  useLayoutEffect(() => tabBarChrome.setHidden(hidden), [hidden]);
  useEffect(() => tabBarChrome.reset, []);
  useEffect(() => tabBarChrome.expand(), [state.index]);

  const visibilityStyle = useAnimatedStyle(() => {
    if (reduced) {
      return {
        opacity: withTiming(hidden ? 0 : 1, REDUCED_FADE),
        transform: [{ translateY: 0 }],
      };
    }
    return {
      opacity: 1,
      transform: [{ translateY: withTiming(hidden ? travel : 0, SLIDE) }],
    };
  });
  const sizeStyle = useAnimatedStyle(() => ({
    // A mesma mola das abas, para a borda e o conteúdo andarem juntos.
    width: reduced ? width : withSpring(width, spring.snappy),
    height: reduced ? height : withSpring(height, spring.snappy),
  }));

  const press = (index: number) => {
    const route = state.routes[index];
    const event = navigation.emit({
      type: 'tabPress',
      target: route.key,
      canPreventDefault: true,
    });

    // Na aba ativa, a pilha do domínio trata o `tabPress` voltando ao início.
    if (index !== state.index && !event.defaultPrevented) {
      navigation.navigate(route.name, route.params);
    }
  };

  const longPress = (index: number) =>
    navigation.emit({
      type: 'tabLongPress',
      target: state.routes[index].key,
    });

  return (
    <View style={styles.root} pointerEvents="box-none">
      {!hidden && <BarBackdrop height={bottom + height + space[4]} />}
      <Animated.View
        entering={reduced ? undefined : ENTER}
        pointerEvents="box-none"
      >
        <Animated.View
          style={[
            styles.position,
            {
              paddingBottom: bottom,
              paddingLeft: insets.left,
              paddingRight: insets.right,
            },
            visibilityStyle,
          ]}
          pointerEvents={hidden ? 'none' : 'box-none'}
          accessibilityElementsHidden={hidden}
          importantForAccessibility={hidden ? 'no-hide-descendants' : 'auto'}
        >
          <Animated.View
            style={[
              styles.bar,
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
              },
              sizeStyle,
            ]}
          >
            <TabBarTrack
              names={names}
              activeIndex={state.index}
              width={contentWidth(width)}
              expanding={style === 'expanding'}
              compact={compact}
              cartCount={cartCount}
              onPress={press}
              onLongPress={longPress}
            />
          </Animated.View>
        </Animated.View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  // Fora do fluxo: as telas ocupam a janela inteira e a barra fica por cima.
  root: { position: 'absolute', left: 0, right: 0, bottom: 0 },
  position: { alignItems: 'center' },
  bar: {
    padding: floatingTabBar.itemInset,
    borderWidth: BORDER_WIDTH,
    borderRadius: radius.full,
    boxShadow: elevation.e2,
  },
});
