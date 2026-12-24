import React from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  SharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import {
  Badge,
  COMPACT_FONT_SCALE_LIMIT,
  ColorToken,
  Icon,
  IconName,
  iconPressScale,
  motion,
  space,
  spring,
  Text,
} from '@omnistore/ui';

/** `stacked`: rótulo embaixo; `inline`: ao lado; `icon`: sem rótulo. */
export type TabItemLayout = 'stacked' | 'inline' | 'icon';

type Props = {
  index: number;
  icon: IconName;
  label: string;
  layout: TabItemLayout;
  color: ColorToken;
  badge: number;
  /** Índice da aba sob o dedo, ou -1. */
  pressedIndex: SharedValue<number>;
  reduced: boolean;
};

/**
 * Ícone, contador e rótulo de uma aba. A barra desenha cada um duas vezes: na
 * cor apagada e, por cima, recortado pela pílula, na cor de destaque.
 */
export function TabItemContent({
  index,
  icon,
  label,
  layout,
  color,
  badge,
  pressedIndex,
  reduced,
}: Props) {
  const iconStyle = useAnimatedStyle(() => {
    if (reduced) return { transform: [{ scale: 1 }] };

    const scale =
      pressedIndex.get() === index
        ? withTiming(iconPressScale, { duration: motion.press })
        : withSpring(1, spring.bouncy);

    return { transform: [{ scale }] };
  });

  return (
    <View style={[styles.content, layout === 'inline' && styles.inline]}>
      <Animated.View style={iconStyle}>
        <Icon name={icon} color={color} />
        <Badge count={badge} />
      </Animated.View>
      {layout !== 'icon' && (
        <Text
          variant="caption"
          color={color}
          numberOfLines={1}
          adjustsFontSizeToFit
          maxFontSizeMultiplier={COMPACT_FONT_SCALE_LIMIT}
        >
          {label}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: space[1],
  },
  inline: { flexDirection: 'row', gap: space[2] },
});
