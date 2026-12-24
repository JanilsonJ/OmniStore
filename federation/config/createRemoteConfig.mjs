import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as Repack from '@callstack/repack';
import { REMOTES } from './remotes.mjs';
import { createReanimatedPlugin, getModuleRules } from './rules.mjs';
import { createShared } from './shared.mjs';

const projectRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../..',
);

export function createRemoteConfig(key) {
  const { name, exposes } = REMOTES[key];

  return Repack.defineRspackConfig({
    context: projectRoot,
    entry: Object.values(exposes)[0],
    output: {
      uniqueName: name,
      // Cada build precisa da própria pasta: o Re.Pack limpa a saída a cada build.
      path: `[context]/build/federation/${key}/[platform]`,
    },
    resolve: {
      ...Repack.getResolveOptions({ enablePackageExports: true }),
    },
    module: { rules: getModuleRules() },
    plugins: [
      new Repack.RepackPlugin(),
      createReanimatedPlugin(),
      new Repack.plugins.ModuleFederationPluginV2({
        name,
        filename: `${name}.container.bundle`,
        exposes,
        shared: createShared({ eager: false }),
        dts: false,
      }),
    ],
  });
}
