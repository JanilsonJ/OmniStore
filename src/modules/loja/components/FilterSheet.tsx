import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { BottomSheet, Button, Chip, space, Text } from '@omnistore/ui';
import { CATEGORIES } from '../catalog/categories';
import { SORT_OPTIONS } from '../catalog/catalogQuery';
import { useCatalogStore } from '../store/useCatalogStore';
import { SortOption } from './SortOption';

type Props = {
  visible: boolean;
  onClose: () => void;
};

/**
 * Ordem e categoria. As escolhas só valem em "Ver resultados"; fechar de outro
 * jeito as descarta.
 */
export function FilterSheet({ visible, onClose }: Props) {
  const { category, sort, setFilters } = useCatalogStore();
  const [draft, setDraft] = useState({ category, sort });
  const [wasVisible, setWasVisible] = useState(visible);

  // Cada abertura parte do que está aplicado.
  if (visible !== wasVisible) {
    setWasVisible(visible);
    if (visible) setDraft({ category, sort });
  }

  const apply = () => {
    setFilters(draft);
    onClose();
  };

  return (
    <BottomSheet
      visible={visible}
      title="Filtrar e ordenar"
      onClose={onClose}
      footer={
        <View style={styles.actions}>
          <Button
            label="Limpar"
            variant="outline"
            onPress={() => setDraft({ category: null, sort: 'relevance' })}
          />
          <Button label="Ver resultados" onPress={apply} style={styles.apply} />
        </View>
      }
    >
      <Text variant="caption" color="textMuted" accessibilityRole="header">
        Ordenar por
      </Text>
      <View accessibilityRole="radiogroup">
        {SORT_OPTIONS.map(option => (
          <SortOption
            key={option.value}
            label={option.label}
            checked={draft.sort === option.value}
            onPress={() => setDraft({ ...draft, sort: option.value })}
          />
        ))}
      </View>

      <Text variant="caption" color="textMuted" accessibilityRole="header">
        Categoria
      </Text>
      <View style={styles.categories}>
        {CATEGORIES.map(({ slug, label }) => {
          const selected = draft.category === slug;

          return (
            <Chip
              key={slug}
              label={label}
              selected={selected}
              // Tocar na escolhida volta a todas.
              onPress={() =>
                setDraft({ ...draft, category: selected ? null : slug })
              }
            />
          );
        })}
      </View>
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  categories: { flexDirection: 'row', flexWrap: 'wrap', columnGap: space[2] },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: space[3] },
  apply: { flex: 1 },
});
