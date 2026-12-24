import { useSyncExternalStore } from 'react';
import { AccessibilityInfo } from 'react-native';
import { createStore } from '../state/createStore';

const appAllowsMotion = createStore(true);
const systemReducesMotion = createStore(false);
let watchingSystem = false;

function subscribeToSystem(listener: () => void) {
  // Uma única inscrição para o app inteiro, feita no primeiro uso.
  if (!watchingSystem) {
    watchingSystem = true;
    AccessibilityInfo.isReduceMotionEnabled().then(systemReducesMotion.set);
    AccessibilityInfo.addEventListener(
      'reduceMotionChanged',
      systemReducesMotion.set,
    );
  }
  return systemReducesMotion.subscribe(listener);
}

/** Lado de escrita da preferência; só o host chama. */
export const motionPreference = {
  /**
   * O app só consegue desligar o movimento: "Remover animações" do Android
   * prevalece mesmo com `true`.
   */
  setAppMotionEnabled(enabled: boolean): void {
    appAllowsMotion.set(enabled);
  },
};

/** `true` quando o sistema ou o app pedem movimento reduzido. */
export function useReducedMotion(): boolean {
  const app = useSyncExternalStore(
    appAllowsMotion.subscribe,
    appAllowsMotion.get,
  );
  const system = useSyncExternalStore(
    subscribeToSystem,
    systemReducesMotion.get,
  );
  return system || !app;
}
