import React from 'react';
import { StyleSheet, View } from 'react-native';
import {
  BORDER_WIDTH,
  radius,
  Skeleton,
  space,
  typography,
  useTheme,
} from '@omnistore/ui';
import { GRID_GAP } from '../hooks/useGridColumns';
import { IMAGE_ASPECT_RATIO } from './ProductCard';

const ROWS = 2;

type Props = { columns: number; itemWidth: number };

/** A grade antes de chegar, no formato dos cartões. */
export function CatalogSkeleton({ columns, itemWidth }: Props) {
  const { colors } = useTheme();

  return (
    <View
      accessible
      accessibilityLabel="Carregando produtos"
      style={styles.grid}
    >
      {Array.from({ length: columns * ROWS }, (_, index) => (
        <View
          key={index}
          style={[
            styles.card,
            {
              width: itemWidth,
              backgroundColor: colors.surface,
              borderColor: colors.border,
            },
          ]}
        >
          <Skeleton aspectRatio={IMAGE_ASPECT_RATIO} />
          <Skeleton height={typography.caption.lineHeight} width="90%" />
          <Skeleton height={typography.caption.lineHeight} width="50%" />
          <Skeleton height={typography.title3.lineHeight} width="65%" />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: GRID_GAP },
  card: {
    padding: space[2],
    gap: space[2],
    borderWidth: BORDER_WIDTH,
    borderRadius: radius.xl,
  },
});
