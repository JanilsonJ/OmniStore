import { useEffect } from 'react';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { toast } from '@omnistore/ui';
import type { StoreRequest } from '../../../shared/types/modules';
import { parseStoreRequest } from '../../../shared/utils/parseStoreRequest';
import type { LojaStackParamList } from '../navigation/LojaNavigator';
import { useCatalogStore } from '../store/useCatalogStore';

type Navigation = NativeStackNavigationProp<LojaStackParamList, 'Catalog'>;

function open(navigation: Navigation, request: StoreRequest) {
  // Um atalho parte do catálogo, e não da tela em que a Loja tinha ficado.
  navigation.popTo('Catalog');
  const { clearFilters, setFilters } = useCatalogStore.getState();

  switch (request.screen) {
    case 'catalog':
      clearFilters();
      setFilters({ category: request.category ?? null });
      break;
    case 'search':
      clearFilters();
      navigation.navigate('Search');
      break;
    case 'product':
      navigation.navigate('ProductDetail', { productId: request.productId });
      break;
    case 'cart':
      navigation.navigate('Cart');
      break;
  }
}

/**
 * Recebe o atalho entregue pelo host. Fica no catálogo, a raiz da pilha, que
 * existe sempre que a navegação da Loja existe.
 */
export function useStoreRequestInbox(
  navigation: Navigation,
  incoming: unknown,
  onReceived: (() => void) | undefined,
) {
  useEffect(() => {
    if (incoming === undefined) return;

    // Adiado: no remote recém-carregado, o navegador ainda grava o estado
    // inicial depois deste efeito e desfaria a navegação.
    const timer = setTimeout(() => {
      const request = parseStoreRequest(incoming);
      if (request) {
        open(navigation, request);
      } else {
        toast.show({
          message: 'Esta versão da Loja não abre este atalho. Atualize o app.',
        });
      }
      onReceived?.();
    }, 0);
    return () => clearTimeout(timer);
  }, [incoming, onReceived, navigation]);
}
