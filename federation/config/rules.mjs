import * as Repack from '@callstack/repack';
import { ReanimatedPlugin } from '@callstack/repack-plugin-reanimated';

/**
 * Transformação usada pelo host e por todos os remotes: precisam ser iguais.
 *
 * O `babel-swc-loader` lê o babel.config.js e só deixa para o SWC o que o SWC
 * sabe fazer. O `builtin:swc-loader` de antes ignorava o Babel, e sem o plugin
 * dele os worklets não são gerados.
 */
export function getModuleRules() {
  return [
    {
      test: /\.[cm]?[jt]sx?$/,
      type: 'javascript/auto',
      use: { loader: '@callstack/repack/babel-swc-loader', options: {} },
    },
    ...Repack.getAssetTransformRules(),
  ];
}

/**
 * Também igual no host e nos remotes, inclusive no modo local.
 *
 * Quem transforma os worklets é o babel.config.js, então o loader próprio do
 * plugin fica desligado; ele só silencia avisos conhecidos e confere se as
 * dependências estão instaladas.
 */
export function createReanimatedPlugin() {
  return new ReanimatedPlugin({ unstable_disableTransform: true });
}
