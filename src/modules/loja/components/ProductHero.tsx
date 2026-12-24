import React, { useState } from 'react';
import { Image, StyleSheet, View, useWindowDimensions } from 'react-native';
import Animated from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { motion, space, useDelayedFlag, useTheme } from '@omnistore/ui';
import { useSharedProductImage } from '../hooks/useSharedProductImage';
import type { Product } from '../types/product';

type Props = {
  product: Product;
  /** A foto veio voando do cartão do catálogo, e volta para ele. */
  shared: boolean;
};

/** Foto no topo da página do produto, por baixo da barra de status. */
export function ProductHero({ product, shared }: Props) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const sharedImage = useSharedProductImage(product.id, shared);
  const [fullLoaded, setFullLoaded] = useState(false);
  // Baixar, decodificar e trocar a foto grande durante o voo custa quadros.
  const landed = useDelayedFlag(true, motion.hero);
  const full = product.images[0];
  // Em paisagem a largura faria a foto ocupar a tela toda.
  const size = Math.min(width * 0.75, height * 0.45);
  const frame = [styles.frame, { top: insets.top + space[2] }];

  return (
    <View
      accessible
      accessibilityRole="image"
      accessibilityLabel={`Foto de ${product.title}`}
      style={{ height: insets.top + size, backgroundColor: colors.muted }}
    >
      {/*
       * Uma imagem só, para a volta não deixar uma cópia parada. Começa pela
       * miniatura do cartão, já em cache, para a ida não voar em branco.
       */}
      <Animated.Image
        {...sharedImage}
        source={{ uri: fullLoaded ? full : product.thumbnail }}
        fadeDuration={0}
        style={frame}
        resizeMode="contain"
      />
      {/* Carrega a foto grande fora da vista; a troca já vem do cache. */}
      {full && !fullLoaded && landed && (
        <Image
          source={{ uri: full }}
          onLoad={() => setFullLoaded(true)}
          style={[frame, styles.preload]}
          resizeMode="contain"
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    position: 'absolute',
    left: space[4],
    right: space[4],
    bottom: space[2],
  },
  preload: { opacity: 0 },
});
