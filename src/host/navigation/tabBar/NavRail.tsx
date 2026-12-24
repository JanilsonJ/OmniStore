import React from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  FadeInLeft,
  ReduceMotion,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import {
  BORDER_WIDTH,
  easing,
  elevation,
  floatingTabBar,
  motion,
  navRail,
  radius,
  useTheme,
} from '@omnistore/ui';
import { TabButton } from './TabButton';
import { TabItemContent } from './TabItemContent';
import { TabName, TABS } from './tabs';
import { usePillEdges } from './usePillEdges';

const SLIDE = {
  duration: motion.base,
  easing: Easing.bezier(...easing.standard),
};
const REDUCED_FADE = {
  duration: motion.reducedFade,
  reduceMotion: ReduceMotion.Never,
};
const ENTER = FadeInLeft.duration(motion.screen);

type Props = {
  names: TabName[];
  activeIndex: number;
  cartCount: number;
  hidden: boolean;
  reduced: boolean;
  /** Áreas do sistema: o trilho fica dentro delas. */
  insets: { top: number; bottom: number; left: number };
  onPress: (index: number) => void;
  onLongPress: (index: number) => void;
};

/**
 * A barra de abas das telas largas: um trilho flutuante à esquerda, com os
 * rótulos sempre visíveis. Os estilos "expansível" e "encolher" são só da barra
 * de baixo.
 */
export function NavRail({
  names,
  activeIndex,
  cartCount,
  hidden,
  reduced,
  insets,
  onPress,
  onLongPress,
}: Props) {
  const { colors } = useTheme();
  const pressedIndex = useSharedValue(-1);
  const { start, end } = usePillEdges(
    { start: activeIndex * navRail.itemHeight, width: navRail.itemHeight },
    activeIndex,
    reduced,
  );
  const travel = insets.left + floatingTabBar.sideMargin + navRail.width;

  const visibilityStyle = useAnimatedStyle(() => {
    if (reduced) {
      return {
        opacity: withTiming(hidden ? 0 : 1, REDUCED_FADE),
        transform: [{ translateX: 0 }],
      };
    }
    return {
      opacity: 1,
      transform: [{ translateX: withTiming(hidden ? -travel : 0, SLIDE) }],
    };
  });
  const pillStyle = useAnimatedStyle(() => ({
    top: start.get(),
    height: end.get() - start.get(),
  }));
  // Anda ao contrário da pílula, para o conteúdo dela ficar parado no trilho.
  const revealStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: -start.get() }],
  }));

  const content = (name: TabName, index: number, selected: boolean) => (
    <TabItemContent
      index={index}
      icon={TABS[name].icon}
      label={TABS[name].label}
      layout="stacked"
      color={selected ? 'onPrimary' : 'textMuted'}
      badge={name === 'Loja' ? cartCount : 0}
      pressedIndex={pressedIndex}
      reduced={reduced}
    />
  );

  return (
    <View
      style={[
        styles.root,
        {
          paddingTop: insets.top,
          paddingBottom: insets.bottom,
          paddingLeft: insets.left + floatingTabBar.sideMargin,
        },
      ]}
      pointerEvents="box-none"
    >
      <Animated.View
        entering={reduced ? undefined : ENTER}
        pointerEvents="box-none"
      >
        <Animated.View
          style={visibilityStyle}
          pointerEvents={hidden ? 'none' : 'auto'}
          accessibilityElementsHidden={hidden}
          importantForAccessibility={hidden ? 'no-hide-descendants' : 'auto'}
        >
          <View
            style={[
              styles.rail,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <View>
              <View accessibilityRole="tablist">
                {names.map((name, index) => (
                  <View key={name} style={styles.item}>
                    <TabButton
                      name={name}
                      index={index}
                      total={names.length}
                      selected={index === activeIndex}
                      cartCount={cartCount}
                      pressedIndex={pressedIndex}
                      onPress={onPress}
                      onLongPress={onLongPress}
                    >
                      {content(name, index, false)}
                    </TabButton>
                  </View>
                ))}
              </View>

              <Animated.View
                style={[
                  styles.pill,
                  { backgroundColor: colors.primary },
                  pillStyle,
                ]}
                pointerEvents="none"
                accessibilityElementsHidden
                importantForAccessibility="no-hide-descendants"
              >
                <Animated.View style={[styles.reveal, revealStyle]}>
                  {names.map((name, index) => (
                    <View key={name} style={styles.item}>
                      {content(name, index, true)}
                    </View>
                  ))}
                </Animated.View>
              </Animated.View>
            </View>
          </View>
        </Animated.View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  // Fora do fluxo, como a barra: as telas reservam o espaço pelo omni-ui.
  root: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    justifyContent: 'center',
  },
  rail: {
    width: navRail.width,
    padding: floatingTabBar.itemInset,
    borderWidth: BORDER_WIDTH,
    borderRadius: radius['2xl'],
    boxShadow: elevation.e2,
  },
  item: { height: navRail.itemHeight },
  pill: {
    position: 'absolute',
    left: 0,
    right: 0,
    overflow: 'hidden',
    borderRadius: radius['2xl'] - floatingTabBar.itemInset,
  },
  reveal: { position: 'absolute', top: 0, left: 0, right: 0 },
});
