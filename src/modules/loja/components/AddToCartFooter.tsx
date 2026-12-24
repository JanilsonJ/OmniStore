import React, { useEffect, useRef, useState } from 'react';
import { View, ViewInstance } from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import { Button, FixedFooter } from '@omnistore/ui';

const CONFIRMATION_MS = 2000;

type Props = {
  /** `source` é o botão, de onde a miniatura sai. */
  onAdd: (source: ViewInstance | null) => void;
};

/** Botão fixo da página do produto, que confirma no próprio rótulo. */
export function AddToCartFooter({ onAdd }: Props) {
  const focused = useIsFocused();
  const button = useRef<ViewInstance>(null);
  // Contador, e não booleano: cada toque reinicia o prazo do "Adicionado".
  const [additions, setAdditions] = useState(0);
  const added = additions > 0;

  useEffect(() => {
    if (!additions) return;

    const timer = setTimeout(() => setAdditions(0), CONFIRMATION_MS);
    return () => clearTimeout(timer);
  }, [additions]);

  const add = () => {
    onAdd(button.current);
    setAdditions(count => count + 1);
  };

  return (
    <FixedFooter active={focused}>
      <View ref={button} collapsable={false}>
        <Button
          size="lg"
          leading={added ? 'check' : 'cart'}
          label={added ? 'Adicionado' : 'Adicionar ao carrinho'}
          onPress={add}
        />
      </View>
    </FixedFooter>
  );
}
