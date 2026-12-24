const KEY = 'app-preferences';

/** Recarrega os módulos, como numa abertura do app, sobre o mesmo storage. */
function openApp(saved?: string) {
  jest.resetModules();
  const { storage } =
    require('../src/shared/utils/storage') as typeof import('../src/shared/utils/storage');
  if (saved) storage.set(KEY, saved);
  const { usePreferencesStore } =
    require('../src/host/store/usePreferencesStore') as typeof import('../src/host/store/usePreferencesStore');

  return { storage, store: usePreferencesStore };
}

test('começa com barra deslizante, fixa e animações ligadas', () => {
  expect(openApp().store.getState()).toMatchObject({
    tabBarStyle: 'sliding',
    tabBarScroll: 'fixed',
    animations: true,
  });
});

test('grava as escolhas e as recupera na abertura seguinte', () => {
  const first = openApp();
  first.store.getState().setTabBarStyle('expanding');
  first.store.getState().setTabBarScroll('shrink');
  first.store.getState().setAnimations(false);
  const saved = first.storage.getString(KEY);

  expect(openApp(saved).store.getState()).toMatchObject({
    tabBarStyle: 'expanding',
    tabBarScroll: 'shrink',
    animations: false,
  });
});
