import React, { ReactNode } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';
import {
  GestureDetector,
  GestureHandlerRootView,
} from 'react-native-gesture-handler';
import Animated from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Text } from '../primitives/Text';
import { useTheme } from '../theme/useTheme';
import { elevation, scrim } from '../tokens/elevation';
import { contentMaxWidth } from '../tokens/layout';
import { radius } from '../tokens/radius';
import { space } from '../tokens/spacing';
import { IconButton } from './IconButton';
import { useSheetMotion } from './useSheetMotion';

export type BottomSheetProps = {
  visible: boolean;
  title: string;
  /**
   * Pedido para fechar (Voltar, X, fundo ou arrasto). Quem usa responde
   * passando `visible={false}`.
   */
  onClose: () => void;
  children: ReactNode;
  /** Ações fixas embaixo, fora da rolagem. */
  footer?: ReactNode;
  testID?: string;
};

/**
 * Painel modal que sobe da base. Abra um de cada vez: um painel não abre outro
 * por cima.
 */
export function BottomSheet({
  visible,
  title,
  onClose,
  children,
  footer,
  testID,
}: BottomSheetProps) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const window = useWindowDimensions();
  const { mounted, drag, sheetStyle, backdropStyle, measure } = useSheetMotion(
    visible,
    onClose,
  );

  if (!mounted) return null;

  return (
    <Modal
      transparent
      statusBarTranslucent
      navigationBarTranslucent
      animationType="none"
      onRequestClose={onClose}
    >
      {/* O Modal é outra janela: os gestos precisam da própria raiz. */}
      <GestureHandlerRootView
        style={styles.root}
        // Durante a saída, um segundo toque não repete a ação.
        pointerEvents={visible ? 'auto' : 'none'}
      >
        <Animated.View
          style={[StyleSheet.absoluteFill, styles.scrim, backdropStyle]}
        />
        {/* Fora do TalkBack, que tem o botão Fechar e o Voltar. */}
        <Pressable
          style={StyleSheet.absoluteFill}
          onPress={onClose}
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
        />
        <Animated.View
          style={[
            styles.sheet,
            {
              backgroundColor: colors.surface,
              maxHeight: window.height - insets.top - space[6],
              paddingBottom: insets.bottom + space[4],
              paddingLeft: insets.left + space[4],
              paddingRight: insets.right + space[4],
            },
            sheetStyle,
          ]}
          onLayout={event => measure(event.nativeEvent.layout.height)}
          testID={testID}
        >
          <GestureDetector gesture={drag}>
            <View>
              <View
                style={[styles.grabber, { backgroundColor: colors.border }]}
              />
              <View style={styles.header}>
                <View style={styles.title}>
                  <Text variant="title3" accessibilityRole="header">
                    {title}
                  </Text>
                </View>
                <IconButton
                  icon="close"
                  accessibilityLabel="Fechar"
                  onPress={onClose}
                />
              </View>
            </View>
          </GestureDetector>
          <ScrollView style={styles.body}>{children}</ScrollView>
          {footer && <View style={styles.footer}>{footer}</View>}
        </Animated.View>
      </GestureHandlerRootView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, justifyContent: 'flex-end' },
  scrim: { backgroundColor: scrim },
  sheet: {
    width: '100%',
    maxWidth: contentMaxWidth,
    alignSelf: 'center',
    borderTopLeftRadius: radius['2xl'],
    borderTopRightRadius: radius['2xl'],
    boxShadow: elevation.e2,
  },
  grabber: {
    alignSelf: 'center',
    width: space[12],
    height: space[1],
    marginTop: space[2],
    borderRadius: radius.full,
  },
  header: { flexDirection: 'row', alignItems: 'center', gap: space[2] },
  title: { flex: 1 },
  body: { flexGrow: 0, flexShrink: 1 },
  footer: { paddingTop: space[3] },
});
