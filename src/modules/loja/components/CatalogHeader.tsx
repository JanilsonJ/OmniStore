import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Button, Chip, SearchEntry, space, Text } from '@omnistore/ui';
import { CATEGORIES, categoryLabel } from '../catalog/categories';
import { sortLabel } from '../catalog/catalogQuery';
import { useCatalogStore } from '../store/useCatalogStore';

type Props = {
  /** Ausente enquanto a lista não chegou. */
  total?: number;
  onOpenSearch: () => void;
  onOpenFilters: () => void;
};

/** Busca, chips e contagem. Rola junto com a grade. */
export function CatalogHeader({ total, onOpenSearch, onOpenFilters }: Props) {
  const { search, category, sort, setFilters } = useCatalogStore();
  const sorted = sort !== 'relevance';
  const filtered = search !== '' || category !== null || sorted;
  // A busca aparece no próprio campo; o botão conta o que está no painel.
  const sheetCount = Number(category !== null) + Number(sorted);

  return (
    <View>
      <SearchEntry
        placeholder="Buscar na Loja"
        value={search}
        onPress={onOpenSearch}
      />

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.chips}
        contentContainerStyle={styles.chipsContent}
      >
        {filtered ? (
          <>
            {search !== '' && (
              <Chip
                label={`“${search}”`}
                accessibilityLabel={`Remover busca ${search}`}
                selected
                removable
                onPress={() => setFilters({ search: '' })}
              />
            )}
            {category && (
              <Chip
                label={categoryLabel(category)}
                accessibilityLabel={`Remover filtro ${categoryLabel(category)}`}
                selected
                removable
                onPress={() => setFilters({ category: null })}
              />
            )}
            {sorted && (
              <Chip
                label={sortLabel(sort)}
                accessibilityLabel={`Remover ordem ${sortLabel(sort)}`}
                selected
                removable
                onPress={() => setFilters({ sort: 'relevance' })}
              />
            )}
          </>
        ) : (
          <>
            {/* Só existe sem filtro: já está escolhido, não há o que fazer. */}
            <Chip label="Tudo" selected onPress={() => {}} />
            {CATEGORIES.map(({ slug, label, icon }) => (
              <Chip
                key={slug}
                label={label}
                leading={icon}
                onPress={() => setFilters({ category: slug })}
              />
            ))}
          </>
        )}
      </ScrollView>

      <View style={styles.summary}>
        <View accessibilityLiveRegion="polite">
          {total !== undefined && (
            <Text variant="caption" color="textMuted">
              {total === 1 ? '1 produto' : `${total} produtos`}
            </Text>
          )}
        </View>
        <Button
          variant="ghost"
          size="sm"
          leading="sliders"
          label={
            sheetCount > 0
              ? `Filtrar e ordenar (${sheetCount})`
              : 'Filtrar e ordenar'
          }
          onPress={onOpenFilters}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  // Os chips rolam até a borda da tela, além da margem da grade.
  chips: { marginHorizontal: -space[4], marginTop: space[2] },
  chipsContent: { paddingHorizontal: space[4], gap: space[2] },
  // Com fonte grande o botão desce em vez de espremer a contagem.
  summary: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: space[2],
  },
});
