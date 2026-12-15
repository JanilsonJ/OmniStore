import { createMMKV } from 'react-native-mmkv';
import { StateStorage } from 'zustand/middleware';

// Cria a instância física do banco no aparelho com um ID isolado
export const storage = createMMKV({
  id: 'omnistore-storage',
});

// Cria a "ponte" no formato exato que o Zustand exige
export const zustandStorage: StateStorage = {
  // Quando o Zustand quer salvar algo, ele chama setItem -> repassamos para storage.set
  setItem: (name, value) => {
    storage.set(name, value);
  },

  // Quando o app abre e o Zustand quer ler -> repassamos para storage.getString
  // O "?? null" garante o retorno null (e não undefined) caso a chave ainda não exista
  getItem: (name) => {
    const value = storage.getString(name);
    return value ?? null;
  },

  // Quando limpamos o storage -> repassamos para storage.remove
  removeItem: (name) => {
    storage.remove(name);
  },
};
