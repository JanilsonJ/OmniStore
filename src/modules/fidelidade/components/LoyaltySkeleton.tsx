import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Skeleton, space } from '@omnistore/ui';

/** Blocos no formato do que está vindo: um cartão alto ou linhas iguais. */
export function LoyaltySkeleton({
  label,
  heights,
}: {
  label: string;
  heights: number[];
}) {
  return (
    <View accessible accessibilityLabel={label} style={styles.list}>
      {heights.map((height, index) => (
        <Skeleton key={index} height={height} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  list: { gap: space[3] },
});
