import React, { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Icon } from '../primitives/Icon';
import type { IconName } from '../primitives/iconDrawings';
import { Text } from '../primitives/Text';
import { useTheme } from '../theme/useTheme';
import { controlHeight, listItemHeight, stateOpacity } from '../tokens/layout';
import { radius } from '../tokens/radius';
import { space } from '../tokens/spacing';

export type ListItemProps = {
  icon: IconName;
  title: string;
  subtitle?: string;
  tone?: 'neutral' | 'danger';
  /** À direita: um estado ou a seta de "avançar". */
  trailing?: ReactNode;
  /** Sem ela, a linha só informa. */
  onPress?: () => void;
  testID?: string;
};

/** Linha com ícone, título e apoio, lida pelo leitor de tela como uma coisa só. */
export function ListItem({
  icon,
  title,
  subtitle,
  tone = 'neutral',
  trailing,
  onPress,
  testID,
}: ListItemProps) {
  const { colors } = useTheme();
  const danger = tone === 'danger';

  const content = (
    <>
      <View
        style={[
          styles.icon,
          { backgroundColor: colors[danger ? 'dangerSoft' : 'muted'] },
        ]}
      >
        <Icon name={icon} color={danger ? 'danger' : 'text'} size="sm" />
      </View>
      <View style={styles.texts}>
        <Text variant="label" color={danger ? 'danger' : 'text'}>
          {title}
        </Text>
        {subtitle && (
          <Text variant="caption" color="textMuted">
            {subtitle}
          </Text>
        )}
      </View>
      {trailing}
    </>
  );

  if (!onPress) {
    return (
      <View accessible style={styles.row} testID={testID}>
        {content}
      </View>
    );
  }

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
      testID={testID}
    >
      {content}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[3],
    minHeight: listItemHeight,
    paddingHorizontal: space[3],
    paddingVertical: space[2],
  },
  icon: {
    width: controlHeight.sm,
    height: controlHeight.sm,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.md,
  },
  texts: { flex: 1 },
  pressed: { opacity: stateOpacity.pressed },
});
