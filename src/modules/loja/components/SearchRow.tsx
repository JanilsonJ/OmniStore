import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import {
  Icon,
  IconName,
  MIN_TOUCH_TARGET,
  space,
  stateOpacity,
  Text,
} from '@omnistore/ui';

type Props = {
  icon: IconName;
  title: string;
  /** Trecho do título em destaque: o que foi digitado. */
  match?: string;
  detail?: string;
  onPress: () => void;
};

/** Divide o título em antes, trecho buscado e depois. */
function split(title: string, match: string) {
  const start = match ? title.toLowerCase().indexOf(match.toLowerCase()) : -1;
  if (start < 0) return [title, '', ''];

  const end = start + match.length;
  return [title.slice(0, start), title.slice(start, end), title.slice(end)];
}

/** Sugestão ou busca recente. */
export function SearchRow({ icon, title, match = '', detail, onPress }: Props) {
  const [before, found, after] = split(title, match);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={detail ? `${title}, ${detail}` : title}
      onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      <Icon name={icon} color="textMuted" size="sm" />
      <View style={styles.title}>
        <Text>
          {before}
          {found !== '' && <Text variant="label">{found}</Text>}
          {after}
        </Text>
      </View>
      {detail && (
        <Text variant="caption" color="textMuted">
          {detail}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[3],
    minHeight: MIN_TOUCH_TARGET,
    paddingHorizontal: space[4],
    paddingVertical: space[2],
  },
  title: { flex: 1 },
  pressed: { opacity: stateOpacity.pressed },
});
