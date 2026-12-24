import React from 'react';
import { StyleSheet, View } from 'react-native';
import {
  AppBar,
  ErrorState,
  Screen,
  Skeleton,
  space,
  typography,
  useDelayedFlag,
  useTheme,
} from '@omnistore/ui';

type Props = {
  failed: boolean;
  onRetry: () => void;
  onBack: () => void;
};

/** A página do produto enquanto ele é buscado pelo id. */
export function ProductPlaceholder({ failed, onRetry, onBack }: Props) {
  const { colors } = useTheme();
  const slow = useDelayedFlag(!failed);

  return (
    <View style={[styles.fill, { backgroundColor: colors.bg }]}>
      <AppBar title="Produto" onBack={onBack} focusMode />
      <Screen bottom="system">
        {failed ? (
          <ErrorState
            title="Não deu para carregar o produto"
            description="Confira a conexão com a internet."
            onRetry={onRetry}
          />
        ) : (
          slow && (
            <View
              accessible
              accessibilityLabel="Carregando o produto"
              style={styles.content}
            >
              <Skeleton height={space[12] * 5} />
              <Skeleton height={typography.title2.lineHeight} width="80%" />
              <Skeleton height={typography.title1.lineHeight} width="40%" />
            </View>
          )
        )}
      </Screen>
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  content: { padding: space[4], gap: space[3] },
});
