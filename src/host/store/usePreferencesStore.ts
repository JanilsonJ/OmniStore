import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { zustandStorage } from '../../shared/utils/storage';

export type TabBarStyle = 'sliding' | 'expanding';
export type TabBarScroll = 'fixed' | 'shrink';

interface PreferencesState {
  tabBarStyle: TabBarStyle;
  tabBarScroll: TabBarScroll;
  /** Vale para o app inteiro. "Remover animações" do Android prevalece. */
  animations: boolean;
  setTabBarStyle: (tabBarStyle: TabBarStyle) => void;
  setTabBarScroll: (tabBarScroll: TabBarScroll) => void;
  setAnimations: (animations: boolean) => void;
}

/** Preferências do aparelho: continuam depois de sair da conta. */
export const usePreferencesStore = create<PreferencesState>()(
  persist(
    set => ({
      tabBarStyle: 'sliding',
      tabBarScroll: 'fixed',
      animations: true,
      setTabBarStyle: tabBarStyle => set({ tabBarStyle }),
      setTabBarScroll: tabBarScroll => set({ tabBarScroll }),
      setAnimations: animations => set({ animations }),
    }),
    {
      name: 'app-preferences',
      storage: createJSONStorage(() => zustandStorage),
    },
  ),
);
