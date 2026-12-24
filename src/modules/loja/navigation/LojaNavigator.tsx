import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { appBarHeader, useStackAnimation } from '@omnistore/ui';
import { CartButton } from '../components/CartButton';
import { Product } from '../types/product';
import { CatalogScreen } from '../screens/CatalogScreen';
import { ProductDetailScreen } from '../screens/ProductDetailScreen';
import { CartScreen } from '../screens/CartScreen';

export type LojaStackParamList = {
  Catalog: undefined;
  ProductDetail: { product: Product };
  Cart: undefined;
};

const Stack = createNativeStackNavigator<LojaStackParamList>();

const renderCartButton = (onPress: () => void) => () =>
  <CartButton onPress={onPress} />;

type Props = {
  onFocusModeChange?: (focused: boolean) => void;
};

export function LojaNavigator({ onFocusModeChange }: Props) {
  // A imagem compartilhada com o produto entra na Fase 4; até lá, só o fade.
  const productAnimation = useStackAnimation('fade');
  const cartAnimation = useStackAnimation('slide_from_right');

  return (
    <Stack.Navigator
      screenOptions={{ header: appBarHeader }}
      // Só o catálogo convive com a barra de abas; o resto é tela de foco.
      screenListeners={({ route }) => ({
        focus: () => onFocusModeChange?.(route.name !== 'Catalog'),
      })}
    >
      <Stack.Screen
        name="Catalog"
        component={CatalogScreen}
        options={({ navigation }) => ({
          title: 'Loja',
          headerRight: renderCartButton(() => navigation.navigate('Cart')),
        })}
      />
      <Stack.Screen
        name="ProductDetail"
        component={ProductDetailScreen}
        options={{
          title: 'Detalhes do Produto',
          animation: productAnimation,
        }}
      />
      <Stack.Screen
        name="Cart"
        component={CartScreen}
        options={{ title: 'Meu Carrinho', animation: cartAnimation }}
      />
    </Stack.Navigator>
  );
}
