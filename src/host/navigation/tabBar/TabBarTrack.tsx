import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';
import { radius, useReducedMotion, useTheme } from '@omnistore/ui';
import { TabItemContent, TabItemLayout } from './TabItemContent';
import { TabSlot } from './TabSlot';
import { computeSlots } from './tabBarLayout';
import { tabAccessibilityLabel, TabName, TABS } from './tabs';
import { usePillEdges } from './usePillEdges';

type Props = {
  names: TabName[];
  activeIndex: number;
  /** Largura final das abas; a animação parte da anterior. */
  width: number;
  expanding: boolean;
  compact: boolean;
  cartCount: number;
  onPress: (index: number) => void;
  onLongPress: (index: number) => void;
};

/** As quatro abas e a pílula que marca a ativa. */
export function TabBarTrack({
  names,
  activeIndex,
  width,
  expanding,
  compact,
  cartCount,
  onPress,
  onLongPress,
}: Props) {
  const { colors } = useTheme();
  const reduced = useReducedMotion();
  const pressedIndex = useSharedValue(-1);
  // Encolhida não há rótulo para alargar a aba ativa.
  const slots = computeSlots(
    width,
    names.length,
    activeIndex,
    expanding && !compact,
  );
  const { start, end } = usePillEdges(slots[activeIndex], activeIndex, reduced);

  const pillStyle = useAnimatedStyle(() => ({
    left: start.get(),
    width: end.get() - start.get(),
  }));
  // Anda ao contrário da pílula, para o conteúdo dela ficar parado na barra.
  const revealStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: -start.get() }],
  }));

  const layoutOf = (index: number): TabItemLayout => {
    if (compact) return 'icon';
    if (!expanding) return 'stacked';
    return index === activeIndex ? 'inline' : 'icon';
  };

  const content = (name: TabName, index: number, selected: boolean) => (
    <TabItemContent
      index={index}
      icon={TABS[name].icon}
      label={TABS[name].label}
      layout={layoutOf(index)}
      color={selected ? 'onPrimary' : 'textMuted'}
      badge={name === 'Loja' ? cartCount : 0}
      pressedIndex={pressedIndex}
      reduced={reduced}
    />
  );

  return (
    <View style={styles.track}>
      <View style={styles.row} accessibilityRole="tablist">
        {names.map((name, index) => (
          <TabSlot key={name} width={slots[index].width} reduced={reduced}>
            <Pressable
              accessibilityRole="tab"
              accessibilityState={{ selected: index === activeIndex }}
              accessibilityLabel={tabAccessibilityLabel(
                name,
                cartCount,
                index + 1,
                names.length,
              )}
              onPress={() => onPress(index)}
              onLongPress={() => onLongPress(index)}
              onPressIn={() => pressedIndex.set(index)}
              onPressOut={() => pressedIndex.set(-1)}
              style={styles.pressable}
              testID={`tab-${name}`}
            >
              {content(name, index, false)}
            </Pressable>
          </TabSlot>
        ))}
      </View>

      <Animated.View
        style={[styles.pill, { backgroundColor: colors.primary }, pillStyle]}
        pointerEvents="none"
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
      >
        <Animated.View style={[styles.reveal, { width }, revealStyle]}>
          {names.map((name, index) => (
            <TabSlot key={name} width={slots[index].width} reduced={reduced}>
              {content(name, index, true)}
            </TabSlot>
          ))}
        </Animated.View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  track: { flex: 1 },
  row: { flex: 1, flexDirection: 'row' },
  pressable: { flex: 1 },
  pill: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    overflow: 'hidden',
    borderRadius: radius.full,
  },
  reveal: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    flexDirection: 'row',
  },
});
