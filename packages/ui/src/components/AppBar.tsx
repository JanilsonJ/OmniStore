import React, { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Text } from '../primitives/Text';
import { useTheme } from '../theme/useTheme';
import { appBarHeight } from '../tokens/layout';
import { space } from '../tokens/spacing';
import { IconButton } from './IconButton';

export type AppBarProps = {
  title: string;
  subtitle?: string;
  /** Com ela, mostra o botão Voltar e usa o título menor. */
  onBack?: () => void;
  /** Ações à direita, como um `IconButton`. */
  trailing?: ReactNode;
};

/** Cabeçalho das telas. Já respeita a barra de status e as laterais. */
export function AppBar({ title, subtitle, onBack, trailing }: AppBarProps) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <View
      style={{
        backgroundColor: colors.bg,
        paddingTop: insets.top,
        paddingLeft: insets.left,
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
          <Text
            variant={onBack ? 'title3' : 'title2'}
            accessibilityRole="header"
            numberOfLines={1}
          >
            {title}
          </Text>
          {subtitle && (
            <Text variant="caption" color="textMuted" numberOfLines={1}>
              {subtitle}
            </Text>
          )}
        </View>
        {trailing}
      </View>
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
export function appBarHeader({
  options,
  route,
  back,
  navigation,
}: AppBarHeaderProps) {
  return (
    <AppBar
      title={options.title ?? route.name}
      onBack={back ? navigation.goBack : undefined}
      trailing={options.headerRight?.({ canGoBack: Boolean(back) })}
    />
  );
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
});
