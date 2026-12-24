import React, { useEffect, useRef, useState } from 'react';
import {
  KeyboardAvoidingView,
  ScrollView,
  StyleSheet,
  TextInputInstance,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { IconButton, Screen, SearchBar, space, Text } from '@omnistore/ui';
import { categoryLabel } from '../catalog/categories';
import { SearchRow } from '../components/SearchRow';
import { useSuggestionsQuery } from '../hooks/useSuggestionsQuery';
import { LojaStackParamList } from '../navigation/LojaNavigator';
import { useCatalogStore } from '../store/useCatalogStore';
import { useRecentSearchesStore } from '../store/useRecentSearchesStore';

type Props = NativeStackScreenProps<LojaStackParamList, 'Search'>;

export function SearchScreen({ navigation }: Props) {
  const [text, setText] = useState(() => useCatalogStore.getState().search);
  const setFilters = useCatalogStore(state => state.setFilters);
  const recent = useRecentSearchesStore(state => state.terms);
  const addRecent = useRecentSearchesStore(state => state.add);
  const suggestions = useSuggestionsQuery(text);
  const input = useRef<TextInputInstance>(null);

  // Com `autoFocus`, o Android perde o teclado durante a transição da pilha.
  useEffect(
    () =>
      navigation.addListener('transitionEnd', event => {
        if (!event.data.closing) input.current?.focus();
      }),
    [navigation],
  );

  const submit = (value: string, anyCategory = false) => {
    const term = value.trim();
    if (term) addRecent(term);
    setFilters(
      anyCategory ? { search: term, category: null } : { search: term },
    );
    navigation.goBack();
  };

  return (
    // Edge-to-edge: o Android não redimensiona a janela pelo teclado.
    <KeyboardAvoidingView behavior="padding" style={styles.fill}>
      <Screen safeTop bottom="system">
        <View style={styles.header}>
          <IconButton
            icon="back"
            accessibilityLabel="Voltar"
            onPress={navigation.goBack}
          />
          <SearchBar
            ref={input}
            placeholder="Buscar na Loja"
            value={text}
            onChangeText={setText}
            onSubmit={submit}
            style={styles.field}
          />
        </View>

        <ScrollView keyboardShouldPersistTaps="handled">
          {suggestions.enabled && (
            <View accessibilityLiveRegion="polite">
              {suggestions.data?.map(product => (
                <SearchRow
                  key={product.id}
                  icon="search"
                  title={product.title}
                  match={suggestions.term}
                  detail={categoryLabel(product.category)}
                  // As sugestões ignoram a categoria; mantê-la esvaziaria a grade.
                  onPress={() => submit(product.title, true)}
                />
              ))}
              {(suggestions.isError || suggestions.data?.length === 0) && (
                <View style={styles.note}>
                  <Text variant="caption" color="textMuted">
                    {suggestions.isError
                      ? 'Sem sugestões agora. Toque em Buscar.'
                      : 'Nenhuma sugestão para este termo.'}
                  </Text>
                </View>
              )}
            </View>
          )}

          {recent.length > 0 && (
            <>
              <View style={styles.note}>
                <Text
                  variant="caption"
                  color="textMuted"
                  accessibilityRole="header"
                >
                  Buscas recentes
                </Text>
              </View>
              {recent.map(term => (
                <SearchRow
                  key={term}
                  icon="clock"
                  title={term}
                  onPress={() => submit(term)}
                />
              ))}
            </>
          )}
        </ScrollView>
      </Screen>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[1],
    paddingLeft: space[1],
    paddingRight: space[4],
    paddingVertical: space[2],
  },
  field: { flex: 1 },
  note: { paddingHorizontal: space[4], paddingVertical: space[2] },
});
