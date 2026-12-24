import { loadRemote } from '@module-federation/runtime';

/**
 * Usa `loadRemote` em vez de `import('remote/Module')`. No Re.Pack 5.5.1, um
 * import estático que falha é reportado como erro fatal e fica no cache de
 * módulos, o que impede uma nova tentativa. Aqui a promessa só é rejeitada.
 */
export async function loadRemoteModule<Module>(id: string): Promise<Module> {
  const remote = await loadRemote<Module>(id);
  if (!remote) throw new Error(`O remote ${id} não retornou um módulo.`);
  return remote;
}
