// MMKV é um módulo nativo; nos testes basta um armazenamento em memória.
export function createMMKV() {
  const data = new Map<string, string>();

  return {
    set: (key: string, value: string) => data.set(key, value),
    getString: (key: string) => data.get(key),
    remove: (key: string) => data.delete(key),
  };
}
