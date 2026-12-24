import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Icon } from '../primitives/Icon';
import type { IconName } from '../primitives/iconDrawings';
import { Text } from '../primitives/Text';
import { useTheme } from '../theme/useTheme';
import type { ColorToken } from '../tokens/colors';
import { contentMaxWidth, stateIconSize } from '../tokens/layout';
import { radius } from '../tokens/radius';
import { space } from '../tokens/spacing';
import { Button } from './Button';

export type StateAction = {
  label: string;
  onPress: () => void;
  leading?: IconName;
};

type Props = {
  icon: IconName;
  iconColor: ColorToken;
  iconBackground: ColorToken;
  title: string;
  description?: string;
  action?: StateAction;
};

/** Base interna de EmptyState e ErrorState: ícone, texto e uma ação. */
export function StateMessage({
  icon,
  iconColor,
  iconBackground,
  title,
  description,
  action,
}: Props) {
  const { colors } = useTheme();

  return (
    <View style={styles.box}>
      <View style={[styles.icon, { backgroundColor: colors[iconBackground] }]}>
        <Icon name={icon} color={iconColor} />
      </View>
      <Text variant="title3" align="center" accessibilityRole="header">
        {title}
      </Text>
      {description && (
        <Text color="textMuted" align="center">
          {description}
        </Text>
      )}
      {action && (
        <Button
          label={action.label}
          leading={action.leading}
          onPress={action.onPress}
          style={styles.action}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    width: '100%',
    maxWidth: contentMaxWidth,
    alignSelf: 'center',
    alignItems: 'center',
    gap: space[3],
    paddingHorizontal: space[6],
    paddingVertical: space[8],
  },
  icon: {
    width: stateIconSize,
    height: stateIconSize,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.xl,
  },
  action: { marginTop: space[2] },
});
