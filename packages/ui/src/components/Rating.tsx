import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Icon } from '../primitives/Icon';
import { Text } from '../primitives/Text';
import { space } from '../tokens/spacing';

const format = (value: number) => value.toFixed(1).replace('.', ',');

const reviews = (count: number) =>
  count === 1 ? '1 avaliação' : `${count} avaliações`;

/** Frase para o leitor de tela, também útil no rótulo de quem contém a nota. */
export function describeRating(value: number, count?: number): string {
  const rating = `Nota ${format(value)} de 5`;
  return count === undefined ? rating : `${rating}, ${reviews(count)}`;
}

/** Nota de 0 a 5 com estrela e, se informada, a quantidade de avaliações. */
export function Rating({ value, count }: { value: number; count?: number }) {
  return (
    <View
      accessible
      accessibilityLabel={describeRating(value, count)}
      style={styles.row}
    >
      <Icon name="star" color="sun" size="sm" filled />
      <Text variant="caption" color="textMuted">
        {count === undefined
          ? format(value)
          : `${format(value)} · ${reviews(count)}`}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: space[1] },
});
