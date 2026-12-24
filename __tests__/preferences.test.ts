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

test('começa no tema do sistema, barra deslizante e fixa, com animações', () => {
  expect(openApp().store.getState()).toMatchObject({
    theme: 'system',
    tabBarStyle: 'sliding',
    tabBarScroll: 'fixed',
    animations: true,
  });
});

test('grava as escolhas e as recupera na abertura seguinte', () => {
  const first = openApp();
  first.store.getState().setTheme('dark');
  first.store.getState().setTabBarStyle('expanding');
  first.store.getState().setTabBarScroll('shrink');
  first.store.getState().setAnimations(false);
  const saved = first.storage.getString(KEY);

  expect(openApp(saved).store.getState()).toMatchObject({
    theme: 'dark',
    tabBarStyle: 'expanding',
    tabBarScroll: 'shrink',
    animations: false,
  });
});

test('preferências gravadas antes do tema continuam valendo', () => {
  const saved = JSON.stringify({
    state: { tabBarStyle: 'expanding', animations: false },
    version: 0,
  });

  expect(openApp(saved).store.getState()).toMatchObject({
    theme: 'system',
    tabBarStyle: 'expanding',
    animations: false,
  });
});
