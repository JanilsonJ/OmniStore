module.exports = {
  preset: '@react-native/jest-preset',
  // A primeira execução compila o React Native inteiro e passa dos 5 s padrão.
  testTimeout: 30000,
  // Sem ele, o Jest escolhe os arquivos `.native` do Reanimated e dos Worklets.
  resolver: 'react-native-reanimated/jest/resolver',
  setupFiles: ['<rootDir>/jest/setup.js'],
  moduleNameMapper: {
    '^host-domains$': '<rootDir>/src/host/domains/local.tsx',
  },
  // O React Navigation publica ESM e precisa passar pelo Babel.
  transformIgnorePatterns: [
    'node_modules/(?!((jest-)?react-native|@react-native(-community)?|@react-navigation)[\\/-])',
  ],
};
