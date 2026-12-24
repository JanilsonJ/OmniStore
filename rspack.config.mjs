import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as Repack from '@callstack/repack';
import { getRemoteUrls } from './federation/config/remotes.mjs';
import {
  createReanimatedPlugin,
  getModuleRules,
} from './federation/config/rules.mjs';
import { createShared } from './federation/config/shared.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * OMNISTORE_MODE define de onde vêm Loja e Fidelidade:
 * - `local` (padrão): entram no bundle do app, sem Module Federation;
 * - `federated`: o host as carrega em runtime a partir dos remotes.
 */
const isFederated = process.env.OMNISTORE_MODE === 'federated';

export default Repack.defineRspackConfig(({ platform }) => ({
  context: __dirname,
  entry: './index.js',
  output: {
    uniqueName: 'omnistore_host',
  },
  resolve: {
    ...Repack.getResolveOptions({ enablePackageExports: true }),
    alias: {
      'host-domains$': path.resolve(
        __dirname,
        `src/host/domains/${isFederated ? 'federated' : 'local'}.tsx`,
      ),
    },
  },
  module: { rules: getModuleRules() },
  plugins: [
    new Repack.RepackPlugin(),
    createReanimatedPlugin(),
    isFederated &&
      new Repack.plugins.ModuleFederationPluginV2({
        name: 'omnistore_host',
        remotes: getRemoteUrls(platform),
        shared: createShared({ eager: true }),
        // Em desenvolvimento, o `dts` injeta um plugin que abre um WebSocket
        // antes de o React Native criar esse global, e o app quebra ao abrir.
        dts: false,
      }),
  ],
}));
