import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { AuthSession, User } from '../../shared/types/auth';
import { zustandStorage } from '../../shared/utils/storage';

interface AuthState {
  user: User | null;
  accessToken: string | null;
  hasHydrated: boolean;
  setHasHydrated: (hasHydrated: boolean) => void;
  setSession: (session: AuthSession) => void;
  signOut: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      accessToken: null,
      hasHydrated: false,
      setHasHydrated: (hasHydrated) => set({ hasHydrated }),

      setSession: (session) => {
        set({
          user: session.user,
          accessToken: session.accessToken,
        });
      },

      signOut: () => {
        set({
          user: null,
          accessToken: null,
        });
      },
    }),
    {
      // Nome da chave que será criada dentro do banco 'omnistore-storage'
      name: 'auth-session',

      // Conecta o Zustand ao nosso adaptador do MMKV e converte objetos <-> JSON string
      storage: createJSONStorage(() => zustandStorage),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    },
  ),
);
