/**
 * Fonte única dos remotes conhecidos: nome do container, porta de
 * desenvolvimento e módulos expostos. Host e remotes leem deste arquivo.
 */
export const REMOTES = {
  demo: {
    name: 'omnistore_demo_remote',
    port: 9001,
    exposes: { './Demo': './federation/remote/src/RemoteDemo.tsx' },
  },
  loja: {
    name: 'omnistore_loja',
    port: 9002,
    exposes: {
      './Module': './src/modules/loja/index.tsx',
      './HomeShelf': './src/modules/loja/HomeShelf.tsx',
    },
  },
  fidelidade: {
    name: 'omnistore_fidelidade',
    port: 9003,
    exposes: {
      './Module': './src/modules/fidelidade/index.tsx',
      './PointsSummary': './src/modules/fidelidade/PointsSummary.tsx',
    },
  },
};

/**
 * `localhost` funciona no emulador e no aparelho via `adb reverse`.
 * Para usar a rede local, defina OMNISTORE_REMOTE_HOST com o IP do computador.
 */
const remoteHost = process.env.OMNISTORE_REMOTE_HOST ?? 'localhost';

/**
 * O dev server do Re.Pack publica cada plataforma em um caminho próprio, por
 * isso a URL do manifest precisa do segmento da plataforma.
 */
export function getRemoteUrls(platform) {
  return Object.fromEntries(
    Object.values(REMOTES).map(({ name, port }) => [
      name,
      `${name}@http://${remoteHost}:${port}/${platform}/mf-manifest.json`,
    ]),
  );
}
