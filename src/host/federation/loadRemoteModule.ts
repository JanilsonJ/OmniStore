import { loadRemote } from '@module-federation/runtime';

export type RemoteStatus = 'loaded' | 'failed';

// Resultado da última tentativa de cada remote, para o diagnóstico. O runtime
// não serve para isso: ele registra o módulo antes de o download terminar.
const statuses = new Map<string, RemoteStatus>();

/** `undefined` enquanto nenhum módulo do remote foi pedido. */
export function getRemoteStatus(name: string): RemoteStatus | undefined {
  return statuses.get(name);
}

/**
 * Usa `loadRemote` em vez de `import('remote/Module')`. No Re.Pack 5.5.1, um
 * import estático que falha é reportado como erro fatal e fica no cache de
 * módulos, o que impede uma nova tentativa. Aqui a promessa só é rejeitada.
 */
export async function loadRemoteModule<Module>(id: string): Promise<Module> {
  const [name] = id.split('/');

  try {
    const remote = await loadRemote<Module>(id);
    if (!remote) throw new Error(`O remote ${id} não retornou um módulo.`);
    statuses.set(name, 'loaded');
    return remote;
  } catch (error) {
    statuses.set(name, 'failed');
    throw error;
  }
}
