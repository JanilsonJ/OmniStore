module.exports = {
  presets: ['module:@react-native/babel-preset'],
  // O plugin dos worklets precisa ser o último. Sem caminho relativo, o bundle
  // de desenvolvimento leva o caminho absoluto desta máquina em cada worklet.
  plugins: [['react-native-worklets/plugin', { relativeSourceLocation: true }]],
};
