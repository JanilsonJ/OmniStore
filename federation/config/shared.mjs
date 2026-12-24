import { readFileSync } from 'node:fs';

/**
 * Pacotes que precisam ter uma única instância em runtime:
 * - React e React Native: hooks, renderer e registro de módulos nativos;
 * - React Navigation e TanStack Query: dependem de contexto React do host;
 * - bibliotecas nativas: um componente nativo só pode ser registrado uma vez.
 *
 * Zustand entra para evitar cópias do pacote. Isso não compartilha stores: cada
 * store continua pertencendo ao domínio que a cria.
 *
 * '@omnistore/ui' guarda estado no módulo (a fila de toasts): sem o `shared`,
 * cada build leva a sua cópia e o toast chamado por um remote não aparece no
 * host. A chave é exata; um import por subcaminho viraria cópia.
 */
const SHARED_PACKAGES = [
  '@omnistore/ui',
  'react',
  'react-native',
  '@react-navigation/native',
  '@react-navigation/native-stack',
  '@tanstack/react-query',
  'react-native-gesture-handler',
  'react-native-mmkv',
  'react-native-nitro-modules',
  'react-native-reanimated',
  'react-native-safe-area-context',
  'react-native-screens',
  'react-native-svg',
  'react-native-worklets',
  'zustand',
];

/**
 * Pacotes em que o intervalo exigido não pode ser tirado do package.json de quem
 * importa:
 * - '@omnistore/ui' é instalado por "file:", e esse texto não é semver;
 * - as bibliotecas de animação e gestos aparecem nas devDependencies umas das
 *   outras (e do nitro-modules) com versões antigas, o que geraria aviso de
 *   versão incompatível em runtime.
 */
const EXPLICIT_VERSION_PACKAGES = new Set([
  '@omnistore/ui',
  'react-native-gesture-handler',
  'react-native-reanimated',
  'react-native-svg',
  'react-native-worklets',
]);

/**
 * O Rspack procura a versão no package.json mais próximo do arquivo resolvido. O
 * React Navigation tem um package.json interno sem versão, e nesse caso o pacote
 * deixa de ser fornecido, só com um aviso no build. Por isso ela é informada.
 */
function getInstalledVersion(name) {
  const url = new URL(`../../node_modules/${name}/package.json`, import.meta.url);
  return JSON.parse(readFileSync(url, 'utf8')).version;
}

/**
 * O host usa `eager: true`: o index.js importa o App de forma síncrona, então
 * os pacotes precisam estar no bundle inicial. Os remotes usam `eager: false` e
 * recebem as instâncias do host.
 *
 * Declarar `shared` substitui os padrões do ModuleFederationPluginV2 (Re.Pack
 * 5.5.1); por isso React e React Native aparecem explicitamente na lista.
 */
export function createShared({ eager }) {
  return Object.fromEntries(
    SHARED_PACKAGES.map((name) => {
      const version = getInstalledVersion(name);
      const config = { singleton: true, eager, version };
      // Cada build exige a versão com que foi compilado, ou uma compatível.
      if (EXPLICIT_VERSION_PACKAGES.has(name)) {
        config.requiredVersion = `^${version}`;
      }
      return [name, config];
    }),
  );
}
