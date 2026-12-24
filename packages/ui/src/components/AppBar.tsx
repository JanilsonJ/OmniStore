import React, { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  Extrapolation,
  interpolate,
  SharedValue,
  useAnimatedStyle,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRailInset } from '../chrome/tabBarChrome';
import { useReducedMotion } from '../motion/reducedMotion';
import { Text } from '../primitives/Text';
import { useTheme } from '../theme/useTheme';
import {
  appBarCollapseDistance,
  appBarHeight,
  BORDER_WIDTH,
} from '../tokens/layout';
import { space } from '../tokens/spacing';
import { typography } from '../tokens/typography';
import { IconButton } from './IconButton';

export type AppBarProps = {
  title: string;
  subtitle?: string;
  /** Com ela, mostra o botão Voltar e usa o título menor. */
  onBack?: () => void;
  /** Ações à direita, como um `IconButton`. */
  trailing?: ReactNode;
  /** Tela de foco, sem a barra de abas: não reserva o espaço do trilho. */
  focusMode?: boolean;
  /**
   * Rolagem do conteúdo abaixo. Com ela, o título encolhe acompanhando o dedo
   * e surge a divisória; no movimento reduzido, só a divisória.
   */
  scrollOffset?: SharedValue<number>;
};

// O título grande termina no tamanho do título das telas internas.
const SHRUNK = typography.title3.fontSize / typography.title2.fontSize;

// Só transformação e opacidade: nada é medido de novo a cada quadro.
function CollapsingTitle({
  offset,
  children,
}: {
  offset: SharedValue<number>;
  children: ReactNode;
}) {
  const reduced = useReducedMotion();
  const shrink = useAnimatedStyle(() => ({
    transform: [
      {
        scale: reduced
          ? 1
          : interpolate(
              offset.get(),
              [0, appBarCollapseDistance],
              [1, SHRUNK],
              Extrapolation.CLAMP,
            ),
      },
    ],
  }));

  return (
    <Animated.View style={[styles.shrinking, shrink]}>{children}</Animated.View>
  );
}

function ScrollDivider({ offset }: { offset: SharedValue<number> }) {
  const { colors } = useTheme();
  const fade = useAnimatedStyle(() => ({
    opacity: interpolate(
      offset.get(),
      [0, appBarCollapseDistance],
      [0, 1],
      Extrapolation.CLAMP,
    ),
  }));

  return (
    <Animated.View
      style={[styles.divider, { backgroundColor: colors.border }, fade]}
    />
  );
}

/** Cabeçalho das telas. Já respeita a barra de status e as laterais. */
export function AppBar({
  title,
  subtitle,
  onBack,
  trailing,
  focusMode = false,
  scrollOffset,
}: AppBarProps) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const railInset = useRailInset();
  const heading = (
    <Text
      variant={onBack ? 'title3' : 'title2'}
      accessibilityRole="header"
      numberOfLines={1}
    >
      {title}
    </Text>
  );

  return (
    <View
      style={{
        backgroundColor: colors.bg,
        paddingTop: insets.top,
        paddingLeft: insets.left + (focusMode ? 0 : railInset),
        paddingRight: insets.right,
      }}
    >
      <View style={[styles.row, onBack ? styles.withBack : styles.root]}>
        {onBack && (
          <IconButton
            icon="back"
            accessibilityLabel="Voltar"
            onPress={onBack}
          />
        )}
        <View style={styles.titles}>
          {scrollOffset ? (
            <CollapsingTitle offset={scrollOffset}>{heading}</CollapsingTitle>
          ) : (
            heading
          )}
          {subtitle && (
            <Text variant="caption" color="textMuted" numberOfLines={1}>
              {subtitle}
            </Text>
          )}
        </View>
        {trailing}
      </View>
      {scrollOffset && <ScrollDivider offset={scrollOffset} />}
    </View>
  );
}

/** O que o native-stack entrega a um `header`; só o que o AppBar usa. */
export type AppBarHeaderProps = {
  options: {
    title?: string;
    headerRight?: (props: { canGoBack?: boolean }) => ReactNode;
  };
  route: { name: string };
  /** Presente quando há tela anterior. */
  back?: object;
  navigation: { goBack: () => void };
};

/**
 * Para usar como `header` de um native-stack: `screenOptions={{ header:
 * appBarHeader }}`. O pacote não precisa conhecer o React Navigation.
 */
export function appBarHeader(props: AppBarHeaderProps) {
  return <AppBar {...headerProps(props)} />;
}

/** O mesmo, para uma tela de foco: veja `focusMode`. */
export function focusAppBarHeader(props: AppBarHeaderProps) {
  return <AppBar {...headerProps(props)} focusMode />;
}

function headerProps({
  options,
  route,
  back,
  navigation,
}: AppBarHeaderProps): AppBarProps {
  return {
    title: options.title ?? route.name,
    onBack: back ? navigation.goBack : undefined,
    trailing: options.headerRight?.({ canGoBack: Boolean(back) }),
  };
}

const styles = StyleSheet.create({
  row: {
    minHeight: appBarHeight,
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[1],
    paddingRight: space[1],
  },
  root: { paddingLeft: space[4] },
  withBack: { paddingLeft: space[1] },
  titles: { flex: 1 },
  shrinking: { transformOrigin: 'left center' },
  divider: { height: BORDER_WIDTH },
});
