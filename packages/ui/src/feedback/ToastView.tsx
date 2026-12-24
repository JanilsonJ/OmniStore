import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Text } from '../primitives/Text';
import { useTheme } from '../theme/useTheme';
import { elevation } from '../tokens/elevation';
import { MIN_TOUCH_TARGET } from '../tokens/layout';
import { radius } from '../tokens/radius';
import { space } from '../tokens/spacing';
import type { ToastOptions } from './toast';

type Props = ToastOptions & { onDismiss: () => void };

/** Aparência do toast; quando aparece e some é decidido fora daqui. */
export function ToastView({ message, action, onDismiss }: Props) {
  const { colors } = useTheme();

  const handleAction = () => {
    // Fecha antes: a ação pode abrir outro toast.
    onDismiss();
    action?.onPress();
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.inverse }]}>
      <Text variant="label" color="onInverse" style={styles.message}>
        {message}
      </Text>
      {action && (
        <Pressable
          accessibilityRole="button"
          onPress={handleAction}
          style={styles.action}
        >
          <Text variant="label" color="inverseAccent">
            {action.label}
          </Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: MIN_TOUCH_TARGET,
    paddingHorizontal: space[4],
    borderRadius: radius.lg,
    boxShadow: elevation.e2,
  },
  message: { flex: 1, marginVertical: space[3] },
  action: {
    minWidth: MIN_TOUCH_TARGET,
    minHeight: MIN_TOUCH_TARGET,
    justifyContent: 'center',
    alignItems: 'flex-end',
    paddingLeft: space[3],
  },
});
