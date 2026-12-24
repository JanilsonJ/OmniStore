import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Screen, toast } from '@omnistore/ui';
import { formatMoney } from '../../../shared/utils/money';
import { LojaStackParamList } from '../navigation/LojaNavigator';
import { useCartStore } from '../store/useCartStore';

type Props = NativeStackScreenProps<LojaStackParamList, 'ProductDetail'>;

export function ProductDetailScreen({ route, navigation }: Props) {
  const { product } = route.params;
  const addItem = useCartStore(state => state.addItem);

  const handleAdd = () => {
    addItem(product);
    toast.show({
      message: `${product.title} foi para o carrinho.`,
      action: {
        label: 'Ver carrinho',
        onPress: () => navigation.navigate('Cart'),
      },
    });
  };

  return (
    <Screen scroll bottom="system">
      <View style={styles.container}>
        <Image
          source={{ uri: product.images[0] || product.thumbnail }}
          style={styles.image}
          resizeMode="contain"
        />

        <View style={styles.content}>
          <Text style={styles.brand}>
            {product.brand ? `${product.brand} • ` : ''}
            {product.category}
          </Text>
          <Text style={styles.title}>{product.title}</Text>
          <Text style={styles.rating}>Avaliação: {product.rating} / 5</Text>
          <Text style={styles.price}>{formatMoney(product.price)}</Text>

          <Text style={styles.sectionTitle}>Descrição</Text>
          <Text style={styles.description}>{product.description}</Text>

          <TouchableOpacity style={styles.button} onPress={handleAdd}>
            <Text style={styles.buttonText}>Adicionar ao Carrinho</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: '#FFFFFF' },
  image: { width: '100%', height: 260, backgroundColor: '#F3F4F6' },
  content: { padding: 20 },
  brand: {
    fontSize: 12,
    color: '#6B7280',
    textTransform: 'uppercase',
    fontWeight: '600',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#111827',
    marginTop: 4,
  },
  rating: { fontSize: 14, color: '#D97706', marginTop: 6, fontWeight: '500' },
  price: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#059669',
    marginVertical: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 6,
  },
  description: {
    fontSize: 15,
    color: '#4B5563',
    lineHeight: 22,
    marginBottom: 24,
  },
  button: {
    backgroundColor: '#2563EB',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
});
