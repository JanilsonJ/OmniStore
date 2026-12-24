import { useCallback, useState } from 'react';
import type { StoreRequest } from '../../shared/types/modules';

/**
 * Atalho do Início para a Loja, no mesmo molde do cupom: o host guarda o pedido
 * até a Loja avisar que abriu, porque a aba pode nunca ter sido montada ou o
 * remote ainda estar baixando. O host não interpreta o pedido.
 */
export function useStoreHandoff() {
  const [request, setRequest] = useState<StoreRequest>();

  return {
    request,
    sendRequest: setRequest,
    onRequestReceived: useCallback(() => setRequest(undefined), []),
  };
}
