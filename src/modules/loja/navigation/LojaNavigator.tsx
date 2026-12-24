import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {
  appBarHeader,
  useReducedMotion,
  useStackAnimation,
} from '@omnistore/ui';
import type { StoreRequest } from '../../../shared/types/modules';
import { CartButton } from '../components/CartButton';
import { Product } from '../types/product';
import { CatalogScreen } from '../screens/CatalogScreen';
import { ProductDetailScreen } from '../screens/ProductDetailScreen';
import { CartScreen } from '../screens/CartScreen';
import { OrderConfirmedScreen } from '../screens/OrderConfirmedScreen';
import { ReviewScreen } from '../screens/ReviewScreen';
import { SearchScreen } from '../screens/SearchScreen';
import { boundaryLayout } from './ScreenBoundary';

export type LojaStackParamList = {
  Catalog: undefined;
  Search: undefined;
  /** Do catálogo vem o produto pronto; de um atalho, só o id. */
  ProductDetail: { product: Product } | { productId: number };
  Cart: undefined;
  Review: undefined;
  OrderConfirmed: undefined;
};

const Stack = createNativeStackNavigator<LojaStackParamList>();

const renderCartButton = (onPress: () => void) => () =>
  <CartButton onPress={onPress} />;

type Props = {
  onFocusModeChange?: (focused: boolean) => void;
  onOpenHome?: () => void;
  onOpenCoupons?: () => void;
  request?: StoreRequest;
  onRequestReceived?: () => void;
};

export function LojaNavigator({
  onFocusModeChange,
  onOpenHome,
  onOpenCoupons,
  request,
  onRequestReceived,
}: Props) {
  const fade = useStackAnimation('fade');
  // Vindo de um atalho não há foto para compartilhar: a página sobe.
  const fadeUp = useReducedMotion() ? 'fade' : 'fade_from_bottom';
  const cartAnimation = useStackAnimation('slide_from_right');
  const reviewAnimation = useStackAnimation('slide_from_bottom');
  // O host troca de aba antes de o catálogo receber o foco de volta: sem avisar
  // aqui, a barra piscaria escondida na próxima visita à Loja.
  const openHome =
    onOpenHome &&
    (() => {
      onFocusModeChange?.(false);
      onOpenHome();
    });

  return (
    <Stack.Navigator
      screenOptions={{ header: appBarHeader }}
      screenLayout={boundaryLayout}
      // Só o catálogo convive com a barra de abas; o resto é tela de foco.
      screenListeners={({ route }) => ({
        focus: () => onFocusModeChange?.(route.name !== 'Catalog'),
      })}
    >
      <Stack.Screen
        name="Catalog"
        options={({ navigation }) => ({
          title: 'Loja',
          headerRight: renderCartButton(() => navigation.navigate('Cart')),
        })}
      >
        {props => (
          <CatalogScreen
            {...props}
            request={request}
            onRequestReceived={onRequestReceived}
          />
        )}
      </Stack.Screen>
      <Stack.Screen
        name="Search"
        component={SearchScreen}
        // O próprio campo de busca faz o papel de cabeçalho.
        options={{ headerShown: false, animation: fade }}
      />
      <Stack.Screen
        name="ProductDetail"
        component={ProductDetailScreen}
        // Com `fade`, a foto compartilhada é o único movimento; os botões ficam
        // sobre ela, no lugar do cabeçalho.
        options={({ route }) => ({
          headerShown: false,
          animation: 'productId' in route.params ? fadeUp : fade,
        })}
      />
      <Stack.Screen
        name="Cart"
        options={{ headerShown: false, animation: cartAnimation }}
      >
        {props => <CartScreen {...props} onOpenCoupons={onOpenCoupons} />}
      </Stack.Screen>
      <Stack.Screen
        name="Review"
        component={ReviewScreen}
        options={{ title: 'Revisar pedido', animation: reviewAnimation }}
      />
      <Stack.Screen
        name="OrderConfirmed"
        options={{ headerShown: false, animation: fade }}
      >
        {props => <OrderConfirmedScreen {...props} onOpenHome={openHome} />}
      </Stack.Screen>
    </Stack.Navigator>
  );
}
